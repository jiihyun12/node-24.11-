import { createServer } from 'http';
import { parse } from 'url';
import User from './user_schema.js';
import connect from './connect.js';
import fs from 'node:fs'
import qs from 'node:querystring'
import path from 'path';
// 폴더와 파일의 경로를 지정해주는 모듈로 join(), resolve()를 통해 위치한 경로를
// 절대경로로 알려준다.
// join("/a", "/b")은 전달한 경로 a, b를 무조건 "/a/b"로 붙여주지만,
// resolve("/a", "/b")는 전달한 경로 중 절대 경로("/부터 시작")가 있다면 앞의 경로를 무시한다.
// 결과 "/b"

// VSCode에서 open folder로 연 경로를 절대 경로로 가져온다.
const __dirname = path.resolve();

// MongoDB 연결
connect()

createServer((req, res) => {
  const path = parse(req.url, true).pathname;
  res.setHeader("Content-Type", "text/html; charset=utf-8")
  res.statusCode = 200;

  if(path in pathMap){
    pathMap[path](req, res)
  }else{
    notFound(req, res)
  }

}).listen("8000", () => {
  console.log("Mongoose Server Start!")
})

const join = (req, res) => {
  if(req.method == "GET"){
    // 페이지 요청
    fs.readFile(__dirname + "/join.html", function(err, result){
      if(err){
        console.log("read error, " + err.message)
        res.writeHead(404, {"Content-Type" : "text/html"});
        ("<h1>페이지를 찾을 수 없습니다.</h1>")
      } else {
        res.writeHead(200, {"Content-Type" : "text/html"});
        res.end(result)
      }
    })
  }else if(req.method == "POST"){
    // console.log(req)
    let body = "";
    // 헤더를 통해 정보가 전달되면
    req.on("data", function(data){
      // body 문자열로 데이터를 담는다.
     body += data; 
    });

    req.on("end", async function(){
      let data = qs.parse(body);
      console.log("data", data);
      const userCreated = await User.create(data);
      console.log(userCreated)

      fs.readFile( __dirname + "/login.html", function(err, result){
        if(err){
          console.log("file read fail... :" + err.message)
          res.writeHead(404, { "Content-Type" : "text/html" })
          ("<h1 style='text-align:center;'>페이지를 찾을 수 없습니다.😥</h1>");
        }else{
          res.writeHead(200, { "Content-Type" : "text/html" })
          res.end(result)
        }
      })

    })
  }
}


const login = (req, res) => {
  if(req.method === "GET"){
    fs.readFile(__dirname + "/login.html", function(err, result){
      if(err){
        console.log("file read fail... :" + err.message)
        res.writeHead(404, { "Content-Type" : "text/html" })
        ("<h1 style='text-align:center;'>페이지를 찾을 수 없습니다.😥</h1>");
      }else{
        res.writeHead(200, { "Content-Type" : "text/html" })
        res.end(result)
      }
    })
  }else if(req.method === "POST"){
    let body = "";

    req.on("data", function(data){
      body += data;
    })

    req.on("end", async function(){
      let data = qs.parse(body);
      let path = __dirname + "/login.html";

      const user = await User.findOne({id : data.id })
      if(user){
        // console.log("회원 가입한 유저가 있습니다.")
        // 아이디가 있다면
        if(user.password === data.password){
          path = __dirname + "/login_ok.html"
        }
      }

      fs.readFile(path, function(err, result){
        if(err){
          console.log("file read fail... :" + err.message)
          res.writeHead(404, { "Content-Type" : "text/html" })
          ("<h1 style='text-align:center;'>페이지를 찾을 수 없습니다.😥</h1>");
        }else{
          res.writeHead(200, { "Content-Type" : "text/html" })
          res.end(result)
        }
      })

    })

  }else {;}

}
const notFound = (req, res) => {}

const pathMap = {
  "/join" : join,
  "/login" : login,
}