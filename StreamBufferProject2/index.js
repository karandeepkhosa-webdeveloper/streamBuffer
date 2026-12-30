import http from 'http'
import fs from 'fs'
import { Buffer } from 'buffer'

const app = http.createServer((req, res)=>{
    if(req.url === '/'){

        let result = fs.readFileSync('StreamBufferProject2/message.txt', {encoding:'utf-8'})
        console.log('result is', result)
        res.setHeader('Content-Type','text/html');
        res.write(`
        <p>${result}</p>
        <form action='/message' method="POST">
            <label>enter data</label>
            <input type='text' name='message'/>
            <button type='submit'>add</button>
        </form>    
        `)
        return res.end()
    }
    else if(req.url === '/message'){
        let data = []
        req.on('data', (chunks)=>{
            data.push(chunks);
        })
        req.on('end',()=>{
            let val = Buffer.concat(data).toString().split('=')[1]
            fs.writeFileSync('StreamBufferProject2/message.txt', val, {encoding: 'utf-8'})
            res.writeHead(302, {"location":"/"});
            res.end();
            return;
        })
    }
    else{
        res.statusCode=404;
        res.end(`<h1>Not Found</h1>`)
    }
})

app.listen(3000, ()=>{
    console.log('server is listening')
})