const fs=require('node:fs')
const read=f=>fs.readFileSync(f,'utf8')
let html=read('index.html').replace(/<script src=([\w.]+)><\/script>/g,(_,file)=>'<script>\n'+read(file).replace(/<\/script/gi,'<\\/script')+'\n</script>')
fs.writeFileSync('../Apartamento 18.html',html+'\n<!--\n'+read('THREE-LICENSE.txt')+'\n-->')
