import { MongoClient } from 'mongodb';

const connertion_url = `mongodb+srv://app:1234@app.uaeya.mongodb.net/`;

// mongoDB에 연결
const client = await MongoClient.connect(connertion_url);

// Database 가져오기, 없으면 생성 후 가져오기
const db = client.db("member")

// 컬렉션(테이블)
const collection = db.collection("members")



// 데이터 추가 단일
// await collection.insertOne({ name : "ham" }
// )

// 데이터 추가 (여러개)
// await collection.insertMany([
//     { name : "ham"},
//     { name : "rora"},
//     { name : "lindy"},
//     { name : "tom"},
// ])



// 데이터 조회

// 총 개수
// const count = await collection.countDocuments();

// 전체 조회
// const members = await collection.find().toArray();

// console.log("총 개수: ", count);
// console.log("전체 멤버 : ", members)

// $eq : 일치하는 값을 조회
// const member = await collection.find({ name : {$eq : "rora" }}).toArray();
// console.log(member);

// $ne : 일치하지 않는 값을 조회
// const members = await collection.find({ name : { $ne : "kim" }}).toArray();
// console.log(members);

// $in : 여러 값 중 하나와 일치한 값 조회
// const members = await collection.find({ name : { $in : ["rora", "tom"] }}).toArray();
// console.log(members);

// $nin : 여러 값과 일치하지 않는 값 조회
// const members = await collection.find({ name : { $nin : ["rora", "tom"] }}).toArray();
// console.log(members);


// ------------------------------------------------------------------------------------------
// $not : false를 true로, true를 false로 바꿔서 조회
// const members = await collection.find( { name : { $not : { $eq : "rora" } } } ).toArray();
// console.log(members);

// await collection.deleteMany();

// await collection.insertMany([
//     { name : "ham", age : 20 },
//     { name : "mink", age : 25 },
//     { name : "GD", age : 10 },
//     { name : "JD", age : 22 },
// ])

// %gt  : 지정한 값보다 크거나 같은 값을 조회
// const members = await collection.find( { age : {$gt : 24} } ).toArray()
// console.log(members);

// $lt : 지정한 값보다 작은 값을 조회
// const members = await collection.find({age : {$lt : 25}}).toArray()
// console.log(members)

// $lte : 지정한 값보다 작거나 같은 값을 조회
// const members = await collection.find({age : {$lte : 25}}).toArray()
// console.log(members)

// $or : 하나라도 true면 true
// const members = await collection.find( { $or : [ { name : "GD" }, { name : "JD" } ] } ).toArray();
// console.log(members);

// $and : 모두 true면 true
// const members = await collection.find( { $and : [ { name : "GD"}, { age : 10 } ] } ).toArray();
// console.log(members)

// $nor : 모두 false라면 true
// const members = await collection.find( { $nor : [ { name : "GD"}, { age : 15 } ] } ).toArray();
// console.log(members);

// await collection.deleteMany()

// await collection.insertMany([
//     {
//         name : "kim",
//         age : 17,
//         adress : [
//             { main : "서울", detail : "강남" },
//             { main : "경기", detail : "구리" },

//         ],
//         hobby : ["eat", "sleep"],
//         company : { name : "google", department : "개발"}
//     },
//     {
//         name : "rora",
//         age : 25,
//         adress : [
//             { main : "강원", detail : "춘천" },
//             { main : "서울", detail : "용산" },

//         ],
//         hobby : ["미술", "음악"],
//         company : { name : "LG", department : "고객서비스"}
//     },
//     {
//         name : "lindy",
//         age : 17,
//         adress : [
//             { main : "경북", detail : "대구" },
//             { main : "전북", detail : "용산" },

//         ],
//         hobby : ["무용", "댄스"],
//         company : { name : "naver", department : "클라우드"}
//     },
// ]);

// Embeddata Data 객체
// const members = await collection.find( { "company.name" : "google" } ).toArray();
// console.log(members);

// Embeddata Data 객체
// const members = await collection.find( { address : { $elemMatch : { main : "서울" } } } ).toArray();
// console.log(members);

// 취미 중에서 "음악"을 가지고 있는 유저의 정보를 가져오기
// const members = await collection.find( { hobby : "음악" } ).toArray();
// console.log(members);

// const members = await collection.find( {}, { projection : { name : 1 } } ).toArray();
// console.log(members);

// await collection.deleteMany();

// await collection.insertMany([
//     { name : "ham", age : 20 },
//     { name : "mink", age : 25 },
//     { name : "GD", age : 10 },
//     { name : "JD", age : 22 },
// ]);

// 단일조회
const member = await collection.findOne( { name : "재용" } );
console.log(member);

// 수정
// await collection.updateOne( { _id : member._id }, { $set : { name : "재용" } } )
// const upDateMember = await collection.findOne( { name : "재용" } );
// console.log(upDateMember);

// 삭제
await collection.deleteOne( { name : "재용" } );
const members = await collection.find().toArray();
console.log(members);

