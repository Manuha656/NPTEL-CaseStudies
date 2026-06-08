interface User {
    id: Number,
    name: String,
    email?:string,
    isActive:boolean
}

function getActiveUsers(users:User[]):User[] {
    return users.filter(user=>user.isActive==true);
}

const u1:User = {id:1,name:"manu",isActive:true};
const u2:User = {id:2,name:"sonu",email:"em@gmail.com",isActive:false};

console.log(getActiveUsers([u1,u2]))