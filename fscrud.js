// ........CRUD operation with file system ........
const fs=require('fs')

//create
// fs.writeFileSync('text/apple.txt','it is a fruit')

//read
// const data=fs.readFileSync('text/apple.txt','utf-8')
// console.log(data)

//update
// fs.appendFileSync('text/apple.txt','and it is good for health')
// const data=fs.readFileSync('text/apple.txt','utf-8')
// console.log(data)

//delete
// fs.writeFileSync('text/orange.txt','it is a fruit')
// fs.unlinkSync('text/orange.txt','it is a fruit')

//crud with terminal

const operation=process.argv[2]
const name=process.argv[3]
const content=process.argv[4]
const path='text/'+name+'.txt'
if(operation==='write'){
    fs.writeFileSync(path,content)
}else if(operation==='read'){
    let data =fs.readFileSync(path,'utf-8')
    console.log(data)
}