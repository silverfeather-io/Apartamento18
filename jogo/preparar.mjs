import {FBXLoader} from '../../../../SilverAsset/node_modules/three/examples/jsm/loaders/FBXLoader.js'
import * as T from '../../../../SilverAsset/node_modules/three/build/three.module.js'
import fs from 'fs'
const o=new FBXLoader().parse(fs.readFileSync('../assets/maos/fps-hands.fbx').buffer,'')
o.updateMatrixWorld(true)
const m=o.getObjectByName('basicRigBody')
const V=T.Vector3
const pos=name=>o.getObjectByName(name+'R').getWorldPosition(new V())
const up=pos('f_middle01').sub(pos('hand')).normalize()
const radial=pos('f_index01').sub(pos('f_pinky01'))
radial.addScaledVector(up,-up.dot(radial)).normalize()
const depth=new V().crossVectors(radial,up)
const base=new T.Matrix4().makeBasis(radial,up,depth).setPosition(pos('hand')).invert()
// Adaptação de First Person hands rigged, David Fischer, CC BY.
// Projeta o pulso no referencial da capa e flexiona falanges com pesos do rig.
const coords=[],nails=[],lookup=new Map(),idx=[],nailIdx=[]
function pose(i){
 const v=m.getVertexPosition(i,new V()).applyMatrix4(m.matrixWorld).applyMatrix4(base)
 const {skinIndex,skinWeight}=m.geometry.attributes
 let thumb=0
 for(let j=0;j<4;j++){
  const name=m.skeleton.bones[skinIndex.getComponent(i,j)].name
  if(name.startsWith('thumb'))thumb+=skinWeight.getComponent(i,j)
 }
 let {x:r,y:u,z:d}=v
 const bend=Math.max(0,u-6.2)*(1-thumb),curl=Math.min(1.36,bend*.255)
 let reach=u-bend+(bend?Math.sin(curl)/.255:0)
 let depth=d+(1-Math.cos(curl))/.255
 return [.399-depth*.021-u*.0035, -.233+reach*.021, -.044+r*.022-u*.007+thumb*.047].map(n=>Math.round(n*100000)/100000)
}
for(const g of m.geometry.groups)for(let i=g.start;i<g.start+g.count;i+=3){
 let p=[i,i+1,i+2].map(j=>m.getVertexPosition(j,new V()).applyMatrix4(m.matrixWorld).applyMatrix4(base))
 if(p.some(v=>v.y< -9||Math.abs(v.x)>10||Math.abs(v.z)>10))continue
 for(let j=i;j<i+3;j++){
  const v=pose(j),key=v.join()
  if(!lookup.has(key)){lookup.set(key,coords.length/3);coords.push(...v)}
  ;(g.materialIndex===6?nailIdx:idx).push(lookup.get(key))
 }
}
console.log(coords.length/3,idx.length/3,nailIdx.length/3)
const data={coords,idx,nailIdx}
fs.writeFileSync('maos.js','// First Person hands rigged — David Fischer (CC BY). Créditos em CREDITOS.md.\nconst handData='+JSON.stringify(data)+';\n')
