import { createServer } from 'http';
import { parse } from 'url';

const server = createServer((req, res) => {
  const path = parse(req.url, true).pathname;

  res.setHeader("Content-Type", "text/html; charset=utf-8")
  res.statusCode = 200;

  if(path in pathMap){
    pathMap[path](req, res);
  }else{
    notFound(req, res);
  }

})

server.listen( 8000, () => {
  console.log("Query Server Start!")
})

const newProduct = (req, res) => {
  const query = parse(req.url, true).query;
  console.log(query)
  
  res.end(`
      <h1 style="text-align:center;">✨신상품✨ 소개</h1>
      <ul style="text-align:center;">
        <li>${query.new1}</li>
        <li>${query.new2}</li>
        <li>${query.new3}</li>
      </ul>
    `)

}

const hotProduct = (req, res) => {
    const query = parse(req.url, true).query;
    console.log(query)
    
    res.end(`
        <h1 style="text-align:center;">✨핫한✨ 상품 소개</h1>
        <ul style="text-align:center;">
          <li>${query.hot1}</li>
          <li>${query.hot2}</li>
          <li>${query.hot3}</li>
        </ul>
      `)
  
  }

const notFound = (req, res) => {
  res.statusCode = 404;
  res.end("<h1>404 Not Found</h1>");
}

const pathMap = {
  "/new" : newProduct,
  "/hot" : hotProduct
};
