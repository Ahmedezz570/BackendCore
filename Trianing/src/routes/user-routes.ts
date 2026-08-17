import Router , { type Request ,type Response } from "express" ; 

const router = Router();


router.get("/getusers", (req : Request , res : Response)=>{
       res.status(200).json({
          message : "User List" ,  
            Users :[
                {id : 1 , name : "ahmed" },
                {id : 2100 , name : "ezz"   } 
            ]
        });
 
});


export default router ;