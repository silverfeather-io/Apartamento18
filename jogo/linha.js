'use strict'
// Via lógica contínua, independente dos metros da superfície. Sem timers de parede.
function linhaPalmeiras(c=horizonte.metro){
 const {trecho:L,velocidade:v,aceleracao:a,parada:P,retorno:R,desembarque:U,embarque:B,troca:C,escape:D,inicioChave:lo,fimChave:hi}=c
 const entre=c.carro+c.engate,metade=entre+c.carro/2,via=c.largura/2+1.56
 const tempo=L/v+v/a,chegada=2*tempo+P,meio=chegada+R,ciclo=2*meio,manobra=(R-U-B-C)/2
 const vmax=2*D/(manobra+Math.sqrt(manobra**2-4*D/a))
 if(!(tempo>=2*v/a&&lo>c.comprimento/2&&hi>lo&&D-hi>metade&&vmax<=v&&U>3&&B>3&&P>3))throw Error('Linha Palmeiras · Δ')
 const chaves=[{},{},{}].map(()=>({dono:null,desvio:false,confirmada:true}))
 const trens=['MET-01','MET-02'].map((id,i)=>({id,t:i*meio,atraso:0}))
 function perfil(t,d,v){
  const total=d/v+v/a
  return t<v/a?.5*a*t*t:t>total-v/a?d-.5*a*(total-t)**2:v*(t-.5*v/a)
 }
 const curva=u=>{const f=T.MathUtils.clamp((hi-u)/(hi-lo),0,1);return f*f*(3-2*f)}
 // A chave só muda com o último carro além da garganta ou com a plataforma ocupada e a via livre.
 function autorizar(trem,estacao,desvio){
  const chave=chaves[estacao]
  if(!chave.confirmada||chave.dono&&chave.dono!==trem.id)return false
  if(chave.desvio!==desvio&&Math.abs(trem.x-estacao*L)+metade>=lo&&Math.abs(trem.x-estacao*L)-metade<=hi)return false
  chave.dono=trem.id;chave.desvio=desvio;return true
 }
 function pose(trem){
  const ida=trem.t<meio,s=ida?1:-1,t=trem.t%meio,terminal=ida?2:0
  let x=0,z=s*via,estacao=-1,estado,porta=0,cabine=s,cruzando=false,velocidade=0
  function parada(n,dt,duracao,saida){
   estacao=n;porta=T.MathUtils.clamp(Math.min(dt,duracao-dt)/1.25,0,1)
   estado=dt>duracao-1.25?'Fechando':saida?'Desembarque':'Embarque'
  }
  if(t<tempo||t>=tempo+P&&t<chegada){
   const segundo=t>=tempo+P,u=segundo?t-tempo-P:t
   x=(ida?0:2*L)+s*((segundo?L:0)+perfil(u,L,v))
   velocidade=Math.min(u*a,v,(tempo-u)*a)
   estado=u<v/a?'Acelerando':u>tempo-v/a?'Freando':'Em viagem'
  }else if(t<chegada){
   x=L;parada(1,t-tempo,P,false)
  }else{
   const u=t-chegada
   x=terminal*L
   if(u<U)parada(terminal,u,U,true)
   else if(u<R-B){
    estado='Manobra'
    const q=u-U
    const viagem=q<manobra?q:q-manobra-C
    velocidade=Math.max(0,Math.min(viagem*a,vmax,(manobra-viagem)*a))
    if(q<manobra)x+=s*perfil(q,D,vmax)
    else if(q<manobra+C){x+=s*D;estado='Troca de cabine'}
    else{
     cabine=-s;cruzando=true
     x+=s*(D-perfil(q-manobra-C,D,vmax))
     z=s*via*(1-2*curva(Math.abs(x-terminal*L)))
    }
   }else{
    cabine=-s;z=-s*via;parada(terminal,u-R+B,B,false)
   }
  }
  if(trem.retido)estado='Via em espera'
  const alinhado=estacao>=0&&Math.abs(x-estacao*L)<.001&&Math.abs(Math.abs(z)-via)<.001
  if(trem.retido)velocidade=0
  const reduzir=typeof document!=='undefined'&&document.getElementById('reduce')?.checked
  const balanco=reduzir?0:.014*(velocidade/v)**2*(.71*Math.sin(t*2.4)+.29*Math.sin(t*4.9))
  Object.assign(trem,{x,z,velocidade,balanco,estacao,estado,cabine,porta:alinhado?porta:0,
   aberto:alinhado&&porta===1,embarque:alinhado&&porta===1&&estado==='Embarque'})
  trem.carros=[-entre,0,entre].map(offset=>{
   const cx=x+offset
   if(!cruzando)return {x:cx,z:z+balanco,a:0}
   const trilho=p=>s*via*(1-2*curva(Math.abs(p-terminal*L)))
   return {x:cx,z:trilho(cx)+balanco,a:Math.atan2(trilho(cx-7)-trilho(cx+7),14)}
  })
 }
 trens.forEach(pose)
 function passo(dt){
  // Subdivisão só nas fronteiras de reserva, inversão e liberação, inclusive em salto de teste.
  while(dt>1e-8){
   let passo=dt
   for(const trem of trens){
    const t=trem.t%meio,n=trem.t<meio?2:0,u=t-chegada
    trem.retido=false
    if(u>=U&&u<R-B){
     const desvio=u>=U+manobra+C
     if(u===U||u===U+manobra+C){
      trem.retido=!autorizar(trem,n,desvio)
     }
     if(!trem.retido)passo=Math.min(passo,(desvio?R-B:U+manobra+C)-u)
    }else if(u<U)passo=Math.min(passo,U-u)
    else passo=Math.min(passo,meio-t)
   }
   for(const trem of trens){
    const n=trem.t<meio?2:0
    if(trem.retido)trem.atraso+=passo
    else trem.t=(trem.t+passo)%ciclo
    pose(trem)
    if(trem.estacao===n&&trem.z===(n===2?-via:via)&&chaves[n].dono===trem.id)chaves[n].dono=null
   }
   dt-=passo
  }
 }
 function painel(n,s){
  const marco=n===1?tempo+(s<0?meio:0):n===0?(s>0?ciclo-B:ciclo-R):(s<0?meio-B:chegada)
  return trens.map(trem=>{
   const aqui=trem.estacao===n&&Math.sign(trem.z)===s
   return {trem,aqui,segundos:aqui?0:(marco-trem.t+ciclo)%ciclo}
  }).sort((a,b)=>a.segundos-b.segundos)[0]
 }
 return {trens,chaves,autorizar,passo,painel,via,tempo,ciclo,meio,curva}
}
