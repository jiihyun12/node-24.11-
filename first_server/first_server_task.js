// 어떤 요청에도 "Good-bye😎"를 응답하는 서버 제작하기
// 제작 후 K6를 통해 1000명이 10초동안 동시에 요청하는 성능테스트를 진행!

import {createServer} from 'http'; // createServer를 http모듈에서 가져온다.

const server = createServer((req, res)=>{
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.write("Good-bye😎");

})

server.listen("8000", ()=>{
    console.log("server start")
});