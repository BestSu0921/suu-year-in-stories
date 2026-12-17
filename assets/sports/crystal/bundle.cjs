// Rebuild the offline Three.js renderer after editing a scene.
const fs=require('node:fs');
process.chdir(__dirname);
const files=['members','start','details','hand','actors','studio','chapters','room','entry','passage','savings','../effects','cues','souvenir','interiors','performance','ignition','collection','moments','director'];
const source=files.map(name=>fs.readFileSync(name+'.js','utf8')).join('\n');
const result=require('esbuild').buildSync({stdin:{contents:source,resolveDir:process.cwd()},bundle:true,
  nodePaths:require.resolve.paths('three'),treeShaking:true,minify:true,write:false,format:'iife',target:'es2020'});
fs.writeFileSync('scene.bundle.js',result.outputFiles[0].text);
