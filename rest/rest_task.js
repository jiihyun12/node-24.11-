// "/api/product/3" 요청 시, 아래의 JSON 데이터를 응답한다.
// {"number": 3, "name": "노트북", "price": 1280000, "brand": "삼성"}
// d_rest_task_index.html을 만들고, REST API 서버의 응답을 HTML 화면을 통해 보여준다.

import { createServer } from 'http';
import { parse } from 'url';

createServer((req,res)=>{

    const path = parse(req.url, true).pathname;

    res.setHeader("Content-Type", "application/json; chatset=utf-8");
    res.setHeader("Access-Control-Allow-origin", "*");
    res.setHeader("Access-control-Allow-Crendentials", "true");

    if(path === "/api/product/3"){
        res.end(
            JSON.stringify({
                number : 3,
                name : "노트북",
                price : 100000,
                brand : "삼성"
            })
        )
    }

}).listen("8000", ()=>{
    console.log("REST Server Start")
})