import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
 shopName:{
    type:String 
 },
 shopOwnerName:{
    type:String
 },
 phoneNo:{
    type:String
 },
 emailAddress:{
    type:String
 },
 address:{
    type:String
 },
 gstNo:{
    type:String
 },
 password:{
    type:String
 },
 isActive:{
   type:Boolean,
   default:true
 }
},{timestamps: true})

const User = mongoose.model("User", userSchema)
export default User;