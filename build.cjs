const esbuild=require('esbuild');
const fs=require('node:fs');
const read=name=>fs.readFileSync(name,'utf8').replace(/^\uFEFF/,'');
const uri=(path,type)=>'data:image/'+type+';base64,'+fs.readFileSync(path).toString('base64');
const license=read('THREE-LICENSE.txt');
esbuild.buildSync({
  entryPoints:['src/render/world.js'],bundle:true,format:'iife',globalName:'World',
  outfile:'world.js',target:'es2022',minify:true,legalComments:'inline',banner:{js:'/*!\n'+license+'*/'}
});
const flight=esbuild.buildSync({
  entryPoints:['src/flight.js'],bundle:true,format:'iife',globalName:'Flight',target:'es2022',write:false
}).outputFiles[0].text;
const version=require('./package.json').version;
const game=flight+';\nconst ASTRA_VERSION='+JSON.stringify(version)+';\n'+read('src/play.js');
new Function(game);
fs.writeFileSync('game.js',game);
const css=read('src/ui.css');
fs.writeFileSync('style.css',css);
const js=['world.js','sound.js','game.js'].map(read).join(';\n');
const result=read('index.html')
  .replace('assets/star.svg',()=>uri('assets/star.svg','svg+xml'))
  .replace('<link rel="stylesheet" href="style.css">',()=>'<style>'+css+'</style>')
  .replace(/<script defer .*?<\/script>/g,'')
  .replace('</body>',()=>'<script>\n"use strict";\n'+js.replace(/<\/script/gi,'<\\/script')+'\n</script>\n</body>');
fs.writeFileSync('Astra-Evolve.html',result);
fs.mkdirSync('public',{recursive:true});
fs.writeFileSync('public/index.html',result);
console.log('Offline build',Buffer.byteLength(result),'bytes');
