import http from 'http';

const server = http.createServer((req, res)=>{
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.write("Hello, World");
    setTimeout(()=>{
        res.end("Bye, Node.js!")
    }, 3000)
})

server.listen(8000);