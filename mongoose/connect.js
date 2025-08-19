import mongoose from "mongoose";

const connection_url = `mongodb+srv://app:1234@app.uaeya.mongodb.net/`;

const connect = () => {
    if(process.allowedNodeEnvironmentFlags.NODE_ENV != "production"){ 
        mongoose.set("debug", true)
    }

    mongoose
        .connect(connection_url, {
            dbName : "users" // 프로젝트 이름으로 변경
        })
        .then(()=>{
            console.log("Connection to MongoDB") // 연결 성공
        })
        .catch(()=>{
            console.error("Connected fail to MongoDB") // 연결 실패
            console.log(err)
        })
}

export default connect;
