// This is for user interface 

interface User {
   id : number ,
   name : string ,
   email : string ,
   owner : boolean                 
}

function formateUserInfo (user : User) : string {""
    return `User #${user.id} ${user.name} ${user.email} ${user.owner ? "This is Owner " : "UnRegister Number "}`
}

const newUser : User = {
     id : 1 ,
     name : "AHmed ezz eldin khalil mohmaed khalil ",
     email : "ahmedez570@gmail.com",
     owner : true                
}


console.log(formateUserInfo(newUser))