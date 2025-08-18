
import { Schema, model, Types } from "mongoose";


const postSchema = new Schema({
   title : { type : String, required : true },
   content : { type : String, required : true},
   user : { type : Types.ObjectId, ref : "User", required : true },
   
}, {timestamps : true})


export default model("Post", postSchema, "post");