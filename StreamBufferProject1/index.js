import http from 'http';
import { Buffer } from 'buffer';
import fs from 'fs'

let arr = [1, 2, 3, 4, 5];


const app = http.createServer((req, res) => {
    console.log('server created');
    res.setHeader("Content-Type", "text/html")

    if (req.url === '/') {
        res.end(`
            <form action="/message" method="POST">
            <label for="uname">username:</label>
            <input name='username' id='uname' />
            <button type='submit'>submit</button>
            </form>
            `)

    }
    else {
        if(req.url === '/message'){
            // res.setHeader('Content-Type','text/html')
            let arr = [];
            req.on('data', (chunk) => {
                arr.push(chunk);
            })
            req.on('end', ()=>{
                console.log();
                let result = Buffer.concat(arr).toString().split('=')[1];
                fs.writeFile('data.txt', result, (err)=>{
                    console.log(err);
                    
                } )

                res.statusCode = 200;
                res.end(`<h1>${result}</h1>`);
            })
        }
    }


})

app.listen(3000, () => {
    console.log('server is listeneing')
})