const http = require('http')
const {requestHandler} = require('./routes.js')

const app = http.createServer(requestHandler)

app.listen(3000, ()=>{
    console.log('server is listening')
})