"""Gera classicos.js dos dez TXT UTF-8 conferidos. Uso: python3 jogo/importar-classicos.py PASTA."""
import hashlib
import json
from pathlib import Path
import re
import sys

# As fontes e as escolhas de edição estão em docs/horizonte/biblioteca/README.md.
livros = [
    (55752, 'casmurro', 'Dom Casmurro', 'Machado de Assis', 148),
    (11, 'alice', 'Alice’s Adventures in Wonderland', 'Lewis Carroll', 12),
    (54829, 'cubas', 'Memórias Póstumas de Brás Cubas', 'Machado de Assis', 160),
    (1342, 'pride', 'Pride and Prejudice', 'Jane Austen', 61),
    (69187, 'cortico', 'O Cortiço', 'Aluísio Azevedo', 23),
    (84, 'frankenstein', 'Frankenstein', 'Mary Shelley', 24),
    (68541, 'ateneu', 'O Ateneu', 'Raul Pompeia', 12),
    (35, 'time', 'The Time Machine', 'H. G. Wells', 16),
    (67740, 'iracema', 'Iracema', 'José de Alencar', 33),
    (42, 'jekyll', 'The Strange Case of Dr. Jekyll and Mr. Hyde', 'Robert Louis Stevenson', 10),
]
originais = {
    11: '01b38ea4c710a84bc18d0bd41271a5a1a92b94e97b2812f4dece97d4a694725e',
    1342: 'db9ada266958b1876bb95abedc2e9531813daafcb2ff9c6cf1218d1bfe856883',
    35: '2892e919000e17c83e1dac51b30f4675db50536b644d7579fe8a89bb399a9bdc',
    42: '6f5ebfb79a24bb24e88c8f7e5f35515321e545bf4f137fce6e406c9da0bb2b59',
    54829: '5dca51f1ad0917e39acfa42fb9c08184aa443f674d71d632d18d2ba854958bf9',
    55752: '6f05c91043ba024f4e7e9c7a06ea503e577453516fd52dafe081d61cc6593f98',
    67740: 'e19bbd57aa2fff7715832b52e1c28562d8bdc4a908515609a6f638799d916bac',
    68541: '6823430573966358842c539f23d951dbc55c26eba9c484a6f6713c8dadf5efe1',
    69187: 'f17560b8cc8b260e61251090e62c6ed7794d1e1e57c5a573910bcbf726e169e5',
    84: '2b97b7f8aad508649481d8dd4f6b54f9b965ddb3ba634e9151c815f537b49e42',
}

def romano(n):
    s = ''
    for valor, letra in [(100,'C'), (90,'XC'), (50,'L'), (40,'XL'), (10,'X'),
                          (9,'IX'), (5,'V'), (4,'IV'), (1,'I')]:
        s += letra * (n // valor)
        n %= valor
    return s

def origem(pasta, num):
    dados = (pasta / (str(num)+'.txt')).read_bytes()
    if hashlib.sha256(dados).hexdigest() != originais[num]:
        raise ValueError(f'{num}: a transcrição mudou. Conferir a nova edição antes de importar.')
    s = dados.decode('utf-8-sig').replace('\r\n','\n')
    _, texto, _ = re.split(r'\*\*\* (?:START|END) OF THE PROJECT GUTENBERG EBOOK [^\n]+\*\*\*', s)
    return texto.strip()

def paragrafos(texto):
    return [p.strip() for p in re.split(r'\n[ \t]*\n+',texto) if p.strip()]

def limpar(p, verso=False):
    # Remover marcações da transcrição e quebras mecânicas da coluna impressa.
    if verso or re.search(r'\n {3,}\S',p):
        p = '\n'.join(' '.join(l.split()) for l in p.splitlines())
    else:
        p = ' '.join(p.split())
    return p.replace('_','').replace('--','—')

def importar(pasta, num, nome, titulo, autor, total):
    texto = origem(pasta,num)
    p = paragrafos(texto)
    extras, extras_fim = [], []
    if nome == 'casmurro':
        p = p[p.index('I'):p.index('INDICE')]
    elif nome == 'cubas':
        p = p[p.index('AO LEITOR'):p.index('ÍNDICE')]
        p = [x.replace('CAPIULO CXXIV','CAPITULO CXXIV').replace('[signature]','[assinatura]') for x in p]
        extras = ['AO LEITOR']
    elif nome == 'cortico':
        p = p[9:p.index('INDICE')] + p[p.index('I'):]
        extras = [p[0]]
    elif nome == 'ateneu':
        # O número do primeiro capítulo fica na vinheta do livro impresso.
        p = ['I'] + [x for x in p[p.index('[Figura 01]'):] if not re.fullmatch(r'\[Figura \d+\]',x)]
    elif nome == 'iracema':
        p = p[14:16] + p[p.index('MEU AMIGO'):]
        p[p.index('Agosto de 1995.')] = 'Agosto de 1865.'
        extras = [p[0]]
        extras_fim = ['NOTAS','CARTA\nAO DR. JAGUARIBE']
    elif nome == 'pride':
        texto = texto[texto.index('Chapter I.]'):texto.rindex('CHISWICK PRESS:')].replace('Chapter I.]','Chapter I.')
        # Legendas de ilustrações podem conter colchetes aninhados.
        texto, n = re.subn(r'\[Illustration(?::(?:[^\[\]]|\[[^\]]*\])*)?\]', '', texto)
        assert n == 155 and '[' not in texto
        p = paragrafos(texto)
    elif nome == 'alice':
        p = p[next(i for i,x in enumerate(p) if x.startswith('CHAPTER I.\n')):]
    elif nome == 'frankenstein':
        p = p[p.index('Letter 1'):]
        extras = ['Letter '+str(i) for i in range(1,5)]
        extras_fim = ['Walton, _in continuation._']
    elif nome == 'time':
        p = p[p.index('I.\n Introduction'):]
        extras_fim = ['Epilogue']
    elif nome == 'jekyll':
        titulos = [x.strip() for x in p[p.index('Contents')+1].splitlines()]
        p = p[3:5]+p[p.index(titulos[0]):]
        extras = [p[0]]

    # Localizar cada número em ordem. Nunca descartar os parágrafos intermediários.
    inicios = []
    for i in range(1,total+1):
        r = romano(i)
        def corresponde(t):
            if nome == 'cubas': return t in ('CAPITULO '+r,'CAPÍTULO '+r)
            if nome == 'pride': return t.upper().rstrip('.') == 'CHAPTER '+r
            if nome == 'alice': return t.startswith('CHAPTER '+r+'.\n')
            if nome == 'frankenstein': return t == 'Chapter '+str(i)
            if nome == 'jekyll': return t == titulos[i-1]
            if nome == 'time': return t.startswith(r+'.\n')
            return t in (r, r+'.')
        pos, = [j for j,x in enumerate(p) if corresponde(x)]
        inicios.append(pos)
    cortes = [p.index(x) for x in extras] + inicios + [p.index(x) for x in extras_fim] + [len(p)]
    assert cortes[0] == 0 and cortes == sorted(set(cortes))
    secoes = []
    for a,b in zip(cortes,cortes[1:]):
        titulo_secao = limpar(p[a]).replace('\n',' ')
        if a in inicios and nome in ('cubas','casmurro'):
            titulo_secao = titulo_secao.rstrip('.')+' · '+limpar(p[a+1])
        if a == 0 and extras:
            titulo_secao = {'cortico':'Epígrafes','iracema':'Dedicatória e prólogo',
                            'jekyll':'Dedication'}.get(nome,titulo_secao)
        trechos = [limpar(p[j], (nome=='jekyll' and j==1) or
                          (nome=='alice' and p[j].startswith('[later editions'))) for j in range(a,b)]
        secoes.append([titulo_secao,'\n\n'.join(trechos)])
    assert sum(t[1].count('\n\n')+1 for t in secoes) == len(p)
    s = '\n\n'.join(t[1] for t in secoes)
    assert not re.search(r'gutenberg|\[Illustration|\[Figura |</script',s,re.I)
    print(nome, len(secoes), len(s.split()), len(s), hashlib.sha256(s.encode()).hexdigest())
    return dict(id=nome,title=titulo,author=autor,lang='pt-BR' if num>10000 else 'en',chapters=secoes)

if __name__ == '__main__':
    dados = [importar(Path(sys.argv[1]), *l) for l in livros]
    linhas = ["'use strict'",'// Gerado por importar-classicos.py. Cada seção guarda o título do índice e o texto completo.', 'const classicos=[']
    for livro in dados:
        capitulos = livro.pop('chapters')
        linhas.append(json.dumps(livro, ensure_ascii=False)[:-1]+',"chapters":[')
        linhas.extend(json.dumps(s,ensure_ascii=False)+',' for s in capitulos)
        linhas.append(']},')
    Path(__file__).with_name('classicos.js').write_text('\n'.join(linhas+ [']','']),encoding='utf-8')
