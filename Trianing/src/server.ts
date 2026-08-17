import express, { type Request, type Response } from "express";
import userRourts from "./routes/user-routes.js";
const app = express();

const port = 3000;

app.use(express.json());
app.use("/api",userRourts);


app.listen(port , ()=>{
     console.log(`Server is Running With Port http://localhost:${port}`)               
});