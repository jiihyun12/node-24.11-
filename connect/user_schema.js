import { Schema, model } from "mongoose";


const userSchema = new Schema({
    id : { type : String, unique : true, required : true },
    password : { type : String},
    name : String
})

// model("객체명", 스키마, "컬렉션(테이블)명")
export default model("User", userSchema, "user");