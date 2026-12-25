// Mede o mesmo ponto do mundo em quadros sucessivos, com a câmera movendo-se lateralmente.
module.exports=async({js,sleep,snap})=>{
 const wait=async e=>{
  for(let n=0;n<160;n++){
   try{if(await js('!!('+e+')'))return}catch{}
   await sleep(100)
  }
  throw Error(e)
 }
 await wait("typeof magazine!=='undefined'&&magazine.ready")
 await js(`
 setMode('play');$('hud').style.visibility='hidden'
 window.probe=(start,end,target)=>{
  window.samples=[]
  const surface=document.createElement('canvas'),g=surface.getContext('2d',{willReadFrequently:true})
  surface.width=surface.height=3
  const aim=i=>{
   cam.position.lerpVectors(new V(...start),new V(...end),i/31)
   cam.lookAt(new V(...target));yaw=cam.rotation.y;pitch=cam.rotation.x
  }
  const sample=()=>{
   const c=renderer.domElement
   g.drawImage(c,(c.width>>1)-1,(c.height>>1)-1,3,3,0,0,3,3)
   const px=g.getImageData(0,0,3,3).data
   let total=0
   for(let i=0;i<36;i+=4)total+=px[i]*.21+px[i+1]*.72+px[i+2]*.07
   samples.push(Math.round(total/9))
   if(samples.length<32){aim(samples.length);requestAnimationFrame(sample)}
  }
  aim(0);requestAnimationFrame(sample)
 };void 0`)
 const results={}
 async function track(name,start,end,target){
  await js('probe('+[start,end,target].map(v=>JSON.stringify(v)).join(',')+')')
  await wait('samples.length===32')
  results[name]=await js('Math.max(...samples)-Math.min(...samples)')
  await snap(name)
 }
 await track('tapete',[1.45,1.57,3.47],[2.29,1.57,3.47],[1.642,.028,2.10])
 await js("cam.position.set(19,1.57,4.6);liftTarget=liftAmount=1;updateExtra(.05);onkeydown({code:'Digit1'});void 0")
 await wait('cidade.active')
 await track('asfalto',[496,1.61,249],[502,1.61,249],[500,0,244])
 await track('parede',[519.8,1.61,265.8],[519.8,1.61,269],[518.2,1.48,267.3])
 console.log('Amplitude de luminância em 32 quadros (escala 0–255)',results)
 if(Object.values(results).some(n=>n>24))throw Error('Variação inesperada durante o deslocamento')
}
