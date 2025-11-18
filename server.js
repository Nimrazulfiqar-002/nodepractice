//static api creaing
//steps
//create server
//create dataList
//set header for api creating
//send response in json
const usersData=[
  {
    name:'nimra',
    age:'22',
    email:'nimra@gmail.com'
  },
  {
    name:'hurriya',
    age:'22',
    email:'hurriya@gmail.com'
  },{
    name:'iqra',
    age:'22',
    email:'iqra@gmail.com'
  },
]
const http=require('http');
http.createServer((req,resp)=>{
    resp.setHeader('Content-Type','application/json')
    resp.write(JSON.stringify(usersData))
    resp.end();
}).listen(4000)

