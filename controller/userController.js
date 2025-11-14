import { userList } from "../model/userModel.js"

export function handleUser(req,res){

    const usersData = userList()
    console.log(usersData);
    
    res.render("user", {users: usersData})

}