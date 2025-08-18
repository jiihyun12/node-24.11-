import { createServer } from 'http';
import { parse } from 'url';

const server = createServer((req,res)=>{
    const path = parse(req.url,true).pathname;

    res.setHeader("Content-Type", "application/json; chatset=utf-8")

    // CORS 설정
    res.setHeader("Access-Control-Allow-origin", "*") // 프로토콜, 도메인, 포트번호를 모두 접근할 수 있게
    res.setHeader("Access-control-Allow-Crendentials", "true") // 쿠키, 세션에 관한 정보를 보낼 때 허용해주겠다


    if(path==="/api/user/1"){
        res.end(
            JSON.stringify({
                id : 1,
                name : "함지현",
                email : "j22h.h0h@gmail",
                address : "경기도 남양주시"
            })
        )
    }
}).listen("8000", ()=>{
    console.log("REST Server Start!")
})
