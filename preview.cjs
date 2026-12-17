const http = require('node:http');
const fs = require('node:fs');
const port=Number(process.env.PORT)||5217;
const types={css:'text/css',js:'application/javascript',html:'text/html',png:'image/png',svg:'image/svg+xml'};
http.createServer((req,res)=>{
  let path=new URL(req.url,'http://localhost/').pathname.slice(1)||'index.html';
  if(!/^(index\.html|Astra-Evolve\.html|style\.css|game\.js|world\.js|sound\.js|assets\/(star\.svg|origin\.png))$/.test(path)){
    res.writeHead(404);res.end();return;
  }
  res.setHeader('Content-Type',types[path.split('.').pop()]);
  res.setHeader('Cache-Control','no-store');
  fs.createReadStream(__dirname+'/'+path).pipe(res);
}).listen(port,'127.0.0.1',()=>console.log('ASTRA http://127.0.0.1:'+port));
