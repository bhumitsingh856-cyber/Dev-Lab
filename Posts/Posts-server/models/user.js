import mongoose from "mongoose";

async function connect(){
    try{
        await mongoose.connect("mongodb://localhost:27017/postsProj");
        console.log("DB Connected...");
    }catch(e){
        console.log("Error : "+ e);
    }
}
connect();
const schema = new mongoose.Schema({
    name:String,
    username:String,
    age:Number,
    password:String,
    email:String,
    profilepic:{
        type:String,
        default: `http://localhost:3000/uploads/user.png`
    },
    posts:[
        {type:mongoose.Types.ObjectId,ref:"post"}
    ]
});
export default mongoose.model("model",schema);