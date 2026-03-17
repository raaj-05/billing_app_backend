import mongoose  from "mongoose";

const dbConnect = async()=>{
    const dbUrl = process.env.MONGO_URI
    try {
        await mongoose.connect(dbUrl)
        console.log("DB connected")
    } catch (error) {
        console.log('Error in connecting Database',error)
        process.exit(1)
    }
}

export default  dbConnect;