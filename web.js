//html Web page readfile in node js

const http=require('http')
const fs=require('fs')

http.createServer((req,resp)=>{
    fs.readFile('html/web.html','utf-8',(err,data)=>{
        if(err){
            resp.writeHead(200,{'content-type':'text/plain'})
            resp.write('internal error')
            resp.end()
        }
        resp.writeHead(200,{'content-type':'text/html'})
        resp.write(data)
        resp.end()
    })
}).listen(3000)