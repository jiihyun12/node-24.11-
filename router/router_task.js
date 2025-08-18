// "/user"일 경우 "홍길동님 환영합니다"를 응답
// "/product"일 경우 "상품1, 상품2, 상품3은 판매중입니다!" 응답
// 위 경로 외의 다른 경로는 모두 "페이지를 찾을 수 없습니다"를 응답

import {createServer} from 'http';
import { parse } from 'url';


createServer ((req, res) => {
    const path = parse(req.url, true).pathname;

    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.statusCode = 200;

    if(path === '/user'){
        res.end(`홍길동님 환영합니다`)
    }else if( path === '/product'){
        res.end(`상품1, 상품2, 상품3은 판매중입니다!`)
    }else{
        res.statusCode = 404;
        res.end(`페이지를 찾을 수 없습니다.`)
    }


}).listen("8000")