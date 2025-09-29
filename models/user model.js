import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name : {type: String, required: true},
    BookName : {type: String, required: true},
    date : {type: Number, required: true},
    returndate : {type: Number, required: false}
},{minimize:false})

const UserModel = mongoose.model.User || mongoose.model("User", userSchema)

export default UserModel;