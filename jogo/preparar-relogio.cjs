// Converte o GLB do Alvorada (Blender, Y para cima) em lotes por material.
// node preparar-relogio.cjs caminho/Alvorada.glb
const fs=require('node:fs'),vm=require('node:vm')
const T=vm.runInNewContext(fs.readFileSync(__dirname+'/three.js','utf8')+';THREE',{console,TextDecoder,TextEncoder})
const glb=fs.readFileSync(process.argv[2]),length=glb.readUInt32LE(12)
const doc=JSON.parse(glb.toString('utf8',20,20+length))
function read(i){
 const a=doc.accessors[i],v=doc.bufferViews[a.bufferView],offset=28+length+(a.byteOffset||0)+(v.byteOffset||0)
 if(v.byteStride)throw Error('Exporte sem intercalar atributos')
 const Type={5126:Float32Array,5123:Uint16Array,5125:Uint32Array}[a.componentType]
 return new Type(glb.buffer,glb.byteOffset+offset,a.count*{VEC3:3,VEC2:2,SCALAR:1}[a.type])
}
const groups=doc.materials.map(m=>({name:m.name,vertices:[],indices:[]}))
for(const node of doc.nodes){
 if(node.mesh==null)continue
 const rot=new T.Quaternion(...(node.rotation||[0,0,0,1])),move=new T.Vector3(...(node.translation||[0,0,0]))
 for(const p of doc.meshes[node.mesh].primitives){
  const {POSITION,NORMAL,TEXCOORD_0}=p.attributes,xyz=read(POSITION),normal=read(NORMAL),uv=TEXCOORD_0==null?null:read(TEXCOORD_0)
  const g=groups[p.material],start=g.vertices.length/3
  for(let i=0;i<xyz.length;i+=3){
   const a=new T.Vector3().fromArray(xyz,i).applyQuaternion(rot).add(move)
   const n=new T.Vector3().fromArray(normal,i).applyQuaternion(rot)
   g.vertices.push(a.x,-a.z,a.y+26)
   ;(g.normals??=[]).push(n.x,-n.z,n.y)
   if(uv)(g.uv??=[]).push(uv[i/3*2],1-uv[i/3*2+1])
  }
  for(const i of read(p.indices))g.indices.push(start+i)
 }
}
const encode=a=>Buffer.from(a.buffer).toString('base64')
for(const g of groups){
 if(g.vertices.length/3>=65536)throw Error('Excedeu 16 bits')
 g.vertices=encode(Int16Array.from(g.vertices,x=>Math.round(x*512)))
 g.normals=encode(Int8Array.from(g.normals,x=>Math.round(x*127)))
 if(g.uv)g.uv=encode(Int16Array.from(g.uv,x=>Math.round(x*4096)))
 g.indices=encode(Uint16Array.from(g.indices))
}
fs.writeFileSync(__dirname+'/alvorada.js','// Modelo do Blender, em milímetros. Gerado por preparar-relogio.cjs.\nconst alvoradaData='+JSON.stringify(groups)+'\n')
