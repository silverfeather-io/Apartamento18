'use strict'
// Metros e segundos simulados. A projeção na planta é independente da distância ferroviária.
const horizonte={
 "banco": {
  "altura": 0.46,
  "alcance": 1.8
 },
 "estacoes": [
  {
   "id": "M1",
   "nome": "Mirante",
   "x": 160,
   "z": 233.6,
   "entrada": [
    160,
    255
   ]
  },
  {
   "id": "M2",
   "nome": "Santa Aurora",
   "x": 558,
   "z": 233.6,
   "entrada": [
    552,
    213.85
   ]
  },
  {
   "id": "M3",
   "nome": "Acácias",
   "x": 875,
   "z": 233.6,
   "entrada": [
    881.8,
    253.45
   ]
  }
 ],
 "escada": {
  "comprimento": 10.8,
  "largura": 2.6,
  "degraus": 36
 },
 "metro": {
  "mezanino": 6,
  "plataforma": 18,
  "comprimento": 75,
  "largura": 8,
  "trecho": 2400,
  "velocidade": 10,
  "aceleracao": 1,
  "parada": 20,
  "retorno": 120,
  "desembarque": 20,
  "embarque": 20,
  "troca": 6,
  "carro": 18,
  "engate": 0.5,
  "escape": 156,
  "inicioChave": 48,
  "fimChave": 118
 },
 "torre": {
  "x": 633.15,
  "z": 294,
  "altura": 180,
  "duracao": 180,
  "raio": 18
 }
}
