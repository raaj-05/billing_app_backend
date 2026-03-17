import dbConnect from "../database/connection/db.js";
import app from "../server/server.js";

const PORT = process.env.PORT || 1344

dbConnect()

app.listen(PORT, ()=>{
    console.log(`Server is running ${PORT}`)
})