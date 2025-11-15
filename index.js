import express from "express"

const app = express();


app.get("/", (req,res)=>{
    const users = ["shidhu", "ram", "hari","shyam"]

    let data = `<ul>`;
    for(let i = 0; i<users.length; i++){
        data+=`<li><a href="user/${users[i]}">${users[i]}</a></li>`
    }
    data+=`</ul>`
    res.send(data);
})
app.get("/user/:name",(req,res)=>{
    const userName = req.params.name;
    res.send(`this is ${userName}`)
})



 app.listen(3200);