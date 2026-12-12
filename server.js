const http=require('http'),fs=require('fs');
http.createServer((q,s)=>{let b='{}';try{b=fs.readFileSync(__dirname+'/dist/probe.json','utf8')}catch(e){}s.setHeader('content-type','application/json');s.end(b)}).listen(process.env.PORT||3000);
