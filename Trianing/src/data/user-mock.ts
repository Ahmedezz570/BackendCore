import type {User} from "../types/user-interface.js";
import {UserSchema} from "../validation/user-validation.js"

export let Users : User [] = [  // Array of Objects 
                    {
      id : 1 ,
      name : "ahmed" ,
      email : "ahmedez570@gmail.com" ,
      role : "Owner" ,
      isActive : true 
                    },
                                {
      id : 2 ,
      name : "ahmedez" ,
      email : "ahmedez570@gmail.com" ,
      role : "Owner" ,
      isActive : true 
                    },
                                {
      id : 3 ,
      name : "ahmedezz" ,
      email : "ahmedez570@gmail.com" ,
      role : "Owner" ,
      isActive : true 
                    },
                                {
      id : 4 ,
      name : "ahmed" ,
      email : "ahmedez570@gmail.com" ,
      role : "Owner" ,
      isActive : true 
                    },
                                {
      id : 5 ,
      name : "ahmed" ,
      email : "ahmedez570@gmail.com" ,
      role : "Owner" ,
      isActive : true 
                    },
                                {
      id : 6 ,
      name : "ahmed" ,
      email : "ahmedez570@gmail.com" ,
      role : "Owner" ,
      isActive : true 
                    },
                                {
      id : 7 ,
      name : "ahmed" ,
      email : "ahmedez570@gmail.com" ,
      role : "Owner" ,
      isActive : true 
                    }
];


export function validateUsers(): User[] {
     const result = UserSchema.array().safeParse(Users);

    if (!result.success) {
        console.error("Validation failed:", result.error.issues);

        throw new Error("Invalid users data");
    }

    return result.data;
}
    

// Users [User , User , User , ....]  && User[](Array Of Obj) ≠ User (one Obj) 