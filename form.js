//...............send data from file................

// const http=require('http')
// const fs=require('fs')

// http.createServer((req,resp)=>{
//     fs.readFile('html/web.html','utf-8',(err,data)=>{
//         if(err){
//             resp.writeHead(500,{'content-type':'text/plain'})
//             resp.write('internal error')
//             resp.end();
//             return
//         }
//         resp.writeHead(500,{'content-type':'text/html'})
//         if(req.url=='/'){
//             resp.write(data);
//         }else if(req.url=='/submit'){
//             resp.write('<h1>data submited</h1>')
//         }        
//         resp.end();
//     })
// }).listen(3100)

///........handle submit request data .......

// const http=require('http')
// const fs=require('fs')
// const queryString=require('querystring')

// http.createServer((req,resp)=>{
//     fs.readFile('html/web.html','utf-8',(err,data)=>{
//         if(err){
//             resp.writeHead(500,{'content-type':'text/plain'})
//             resp.write('internal error')
//             resp.end();
//             return
//         }
//         resp.writeHead(500,{'content-type':'text/html'})
//         if(req.url=='/'){
//             resp.write(data);
//         }else if(req.url=='/submit'){
//             let dataBody=[];
//             req.on('data',(chunk)=>{
//                 dataBody.push(chunk);
//             });
//             req.on('end',()=>{
//                 let rawData=Buffer.concat(dataBody).toString();
//                 let readableData=queryString.parse(rawData);
//                 console.log(readableData);
//             });

//             resp.write('<h1>data submited</h1>');
//         }        
//         resp.end();
//     })
// }).listen(3100,()=>{
//     console.log('server started successfully')
// })

//..............create file with requested data ............
const http=require('http')
const fs=require('fs')
const queryString=require('querystring')

http.createServer((req,resp)=>{
    fs.readFile('html/web.html','utf-8',(err,data)=>{
        if(err){
            resp.writeHead(500,{'content-type':'text/plain'})
            resp.write('internal error')
            resp.end();
            return
        }
        resp.writeHead(500,{'content-type':'text/html'})
        if(req.url=='/'){
            resp.write(data);
        }else if(req.url=='/submit'){
            let dataBody=[];
            req.on('data',(chunk)=>{
                dataBody.push(chunk);
            });
            req.on('end',()=>{
                let rawData=Buffer.concat(dataBody).toString();
                let readableData=queryString.parse(rawData);
                let dataString='my name is '+ readableData.username + ''+' my email is' + '' + readableData.email
                console.log(dataString);
                
                //sync way to create file
                fs.writeFileSync('text/'+readableData.username +'.txt',dataString)
                console.log('file created')
                //async way to create file
                // fs.writeFileSync('text/'+readableData.username +'.txt',dataString,'utf-8',(err)=>{
                //     if(err){
                //         resp.end('internal error ')
                //         return false
                //     }else{
                //          console.log('file created')
                //     }
                // })
                
            });

            resp.write('<h1>data submited</h1>');
        }        
        resp.end();
    })
}).listen(3100,()=>{
    console.log('server started successfully')
})