// "/user?name=홍길동"일 경우 "홍길동님 환영합니다!" 응답
// "/product?p1=축구공&p2=농구공&p3=배구공"일 경우 "축구공, 농구공, 배구공은 판매중입니다!" 응답
// 위 경로 외에 다른 경로는 모두 "페이지를 찾을 수 없습니다." 응답

import { createServer } from 'http';
import { parse } from 'url';

const server = createServer((req,res)=>{
    const path = parse(req.url, true).pathname; // URL을 분리
    res.setHeader("Content-Type", "text/html; charset=utf-8")
    res.statusCode = 200;

    if(path in pathMap){
        pathMap[path](req,res)
    }else{
        notFound(req,res)
    }
})

const user = (req, res) => {
    const query = parse(req.url, true).query; // Query Srting 분리
    const { name } = query;
    res.end(`<h1 style = "text-alighn:center;">${name}님 환영합니다</h1>`)
}

const product = (req, res) => {
    const query = parse(req.url, true).query; // Query Srting 분리
    const { p1, p2, p3 } = query;
    res.end(`<h1 style = "text-alighn:center;">${p1},${p2},${p3} 는 판매중입니다.</h1>`)
}

const notFound = (req, res) => {
    res.statusCode = 404;
    res.end(`<h1 style="text-align:center;">페이지를 찾을 수 없습니다.</h1>`)
}

server.listen("8000", () => {
    console.log("Query Server Start")
})

const pathMap = {
    "/user" : user,
    "/product" : product
}

