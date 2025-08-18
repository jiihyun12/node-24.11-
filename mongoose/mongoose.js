// 설치한 모듈을 가져올 때는 확장자가 없다.
// 자바스크립트에서 export를 할 때는 확장자가 있다.

import connect from "./connect.js"; 
import post from "./post_schema.js";
import User from "./user_schema.js";



connect()

// 1개 추가 collection.insert({})
// const user_inserted = await User.create({
//     email : "j22h.h0h@gmail.com" ,
//     name : "함지현",
//     age : 20, 
// })
// console.log(user_inserted)



// 여러개 추가 collection.insertMany([{}, {}, {}])
// const users_inserted = await User.create(
//     {
//         email : "hgd1234@naver.com" ,
//         name : "홍길동",
//         age : 25, 
//     },
//     {
//         email : "lss1234@gmail.com" ,
//         name : "이순신",
//         age : 15, 
//     },
//     {
//         email : "mk1234@gmail.com" ,
//         name : "민케이",
//         age : 18, 
//     },
// )
// console.log(users_inserted)



// 전체조회 collection.find().toArray()
// const users = await User.find();
// for(let user of users){
//     // console.log(user.name)
//     console.log(user._doc)
// };



// 이메일에 gmail이 포함된 회원을 조회
// const users = await User.find({email : {$regex : "gmail"}});
// for(let user of users){
//     console.log(user._doc.age) // gmail을 쓰고있는 회원들의 나이
// }



// 1개 조회
// const user = await User.findOne({ name : "함지현" })
// // console.log(user._doc)

// // 1개 수정
// const userUpdated = await User.updateOne(user, { name : "흰둥이" })
// console.log(userUpdated);



// 여러개 수정
// const usersUpdated = await User.updateMany(
//     { email: { $regex : "gmail" } },
//     { age : 30 }
// )
// console.log(usersUpdated);



// 삭제
// const user = await User.findOne( {email : "j22h.h0h@gmail.com" } );
// const userDeleted = await User.deleteOne(user);
// console.log(userDeleted);



// 여러개 삭제
// const userDeleted = await User.deleteMany( { email : { $regex : "gmail" } } );
// console.log(userDeleted);


// ---------------------------------------------------------------------------------
// 게시판 post_schema.js

// 게시글 추가(연관 데이터 user)
// const user = await User.findOne({ email : "j22h.h0h@gmail.com" })
// console.log(user)

// const postCreated = await post.create({
    //     title : "테스트 제목 1",
    //     content : "테스트 내용1",
    //     user : user
    // })
    // console.log("postCreaded", postCreated)
    
    
    
    // const user1 = await User.findOne({ email : "hgd1234@naver.com" })
    // const user2 = await User.findOne({ email : "lss1234@gmail.com" })
    // const user3 = await User.findOne({ email : "mk1234@gmail.com" })

    // const postCreated = await post.create(
    //     {
    //         title : "테스트 제목2",
    //         content : "테스트 내용2",
    //         user : user1
    //     },
    //     {
    //         title : "테스트 제목3",
    //         content : "테스트 내용3",
    //         user : user2
    //     },
    //     {
    //         title : "테스트 제목4",
    //         content : "테스트 내용4",
    //         user : user3
    //     },
    // )



    // 게시글 전체조회
    // const posts = await post.find().populate("user");
    // console.log(posts)


    // 게시글 제목, 작성자 출력
    // for(let post of posts){
    //     console.log(post.title, post.user.name)
    // }


    // 해당 유저의 데이터를 삭제
    // const user = await User.findOne( { name : "민케이" } );
    // const posts = await post.find({}).populate("user");
    // for(let post of posts){
    //     if(post.user.id === user.id){
    //         await post.deleteOne(post)
    //     }
    // }


    // 회원정보 수정 후 게시글 전체 조회
    // const userUpdated = await User.updateOne(
    //     { name : "홍길동" },
    //     { name : "장보고" }
    // )
    // console.log(userUpdated)


    // 장보고의 이름을 프론트로 바꾸고 전체 조회 후
    // 장보고가 작성한 제목을 콘솔에 출력하기
    // const userChang = await User.findOne( {name : "장보고"} )
    // // console.log(userChang)
    // const userChanged = await User.updateOne(
        //     { name : "장보고"},
        //     { name : "프론트"}
        // )
        // console.log(userChanged) 
        
        
    // const user = await User.findOne( {name : "프론트"} )
    // const posts = await post.find().populate("user");
    //     for(let post of posts){
    //         if(post.user.name == user.name){
    //             console.log(post.title)
    //         }
    //     };


 