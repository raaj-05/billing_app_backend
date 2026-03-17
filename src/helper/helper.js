import jwt from "jsonwebtoken"

 
 const generateToken = async (data)=>{
          const token = jwt.sign(data,process.env.JWT_SECRET_KEY,{expiresIn: process.env.JWT_EXPIRY})
          return token
 }

 export default {
    generateToken
 }