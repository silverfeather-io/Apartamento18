globalThis.assetList=items.filter(i=>!i.userData.action).map((item,i)=>{
 const obj=item.clone()
 obj.position.set(0,0,0)
 const bounds=new T.Box3().setFromObject(obj)
 obj.position.sub(bounds.getCenter(new V()));obj.position.y=-bounds.min.y
 return [String(i+1).padStart(2,'0')+'-'+item.name.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/gi,'-'),obj]
})
const attribution='First Person hands rigged — David Fischer | https://sketchfab.com/3d-models/first-person-hands-rigged-547a45535f0c4fe787948f7a7a6a88db | CC BY https://creativecommons.org/licenses/by/4.0/ | Pose e materiais adaptados'
const pair=new T.Group()
hands.forEach(h=>pair.add(h.clone()))
pair.userData.credit=attribution
binding.userData.credit=attribution
const bookOnly=binding.clone()
bookOnly.remove(...bookOnly.children.slice(-2))
bookOnly.position.set(0,0,0)
assetList.push(['Maos-leitura',pair],['Livro',bookOnly],['Leitura-completa',binding],['Sofa',sofa],['Porta-18',apartmentDoor])
const home=new T.Group()
world.updateMatrixWorld(true)
world.traverse(o=>{
 if(!o.isMesh||o.parent===city||o===skyWall||o===mirror||o.material.opacity===0||o.material===halo||o.material===contact||steam.includes(o)||birds.includes(o.parent))return
 if(o.isInstancedMesh){
  const tmp=new T.Matrix4()
  for(let i=0;i<o.count;i++){
   o.getMatrixAt(i,tmp)
   const copy=new T.Mesh(o.geometry,o.material)
   copy.applyMatrix4(tmp.premultiply(o.matrixWorld));home.add(copy)
  }
 }else{
  const copy=new T.Mesh(o.geometry,o.material)
  copy.applyMatrix4(o.matrixWorld);home.add(copy)
 }
})
assetList.push(['Apartamento-mobiliado-e-hall',home])
globalThis.makeAsset=async i=>{
 const [name,obj]=assetList[i]
 const root=new T.Scene()
 const model=obj.clone();model.name=name;root.add(model)
 const data=await new Exporter().parseAsync(root,{binary:true,onlyVisible:true,maxTextureSize:1024})
 globalThis.binary=new Uint8Array(data);return data.byteLength
}
globalThis.encodedPart=start=>{
 let str=''
 const end=Math.min(binary.length,start+450000)
 for(let i=start;i<end;i+=16384)str+=String.fromCharCode(...binary.subarray(i,Math.min(end,i+16384)))
 return btoa(str)
}
void 0
