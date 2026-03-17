import express from "express";
import routes from '../routes/routes.js';
import cors from 'cors';
const app = express()
const cors = cors()

app.use(cors())
app.use(express.json())
app.use("/api", routes)


export default app;