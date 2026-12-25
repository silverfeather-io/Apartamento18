// Cópia estática para o arquivo Blender. No jogo as instâncias vêm de laundry.machine.
module.exports=async function exportarNuvem(js,sleep){
 for(let i=0;i<160;i++){
  try{if(await js("typeof magazine!=='undefined'&&magazine.ready"))break}catch{}
  await sleep(125)
 }
 const parts=await js(`[laundry.machine,basket].map(root=>{
  root.updateMatrixWorld(true)
  const inverse=root.matrixWorld.clone().invert(),pieces=[]
  root.traverse(o=>{
   if(!o.isMesh)return
   const g=o.geometry,p=g.attributes.position,m=new T.Matrix4().multiplyMatrices(inverse,o.matrixWorld)
   const vertices=[],v=new V()
   for(let i=0;i<p.count;i++){
    v.fromBufferAttribute(p,i).applyMatrix4(m)
    vertices.push([v.x,-v.z,v.y].map(n=>Math.round(n*100000)/100000))
   }
   const indices=g.index?Array.from(g.index.array):Array.from({length:p.count},(_,i)=>i)
   const color=o.name==='Vigia'?'325768':o.name==='LCD'?'152d36':o.material.color.getHexString()
   pieces.push({vertices,indices,color})
  })
  return pieces
 })`)
 const buf=require('node:zlib').gzipSync(JSON.stringify(parts),{level:9})
 require('node:fs').writeFileSync('../cidade/lavadora.json.gz',buf)
 console.log('Peças da lavadora e do cesto',parts.map(p=>p.length))
}
