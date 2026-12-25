const fs=require('fs'),read=f=>fs.readFileSync(f,'utf8')
fs.mkdirSync('dist',{recursive:true})
const js=['content.js','depth.js','chapters.js','reader.js','app.js','learning.js','labs.js','matching.js','biases.js','atlas.js','modules.js','academy.js','design.js','tools.js','scenarios.js','engine.js'].map(read).join(';\n')+';loadState();go(0);if(location.protocol!=="file:"&&navigator.serviceWorker)navigator.serviceWorker.register("./sw.js").catch(()=>{});'
new Function(js)
const html=read('shell.html').replace('/*STYLE*/',()=>read('style.css')+read('design.css')).replace('/*JS*/',()=>js)
fs.writeFileSync('dist/index.html',html)
console.log(html.length)


fs.writeFileSync('index.html',html)
for (const name of ['mark.svg','manifest.webmanifest','sw.js']) fs.copyFileSync(name,'dist/'+name)
