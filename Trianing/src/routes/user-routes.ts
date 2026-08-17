import Router , { type Request ,type Response } from "express" ; 
import {  validateUsers } from "../data/user-mock.js" ;
const router = Router();


router.get("/getusers", (req : Request , res : Response)=>{
      const users = validateUsers();
          res.json(users);
 
});


export default router ;