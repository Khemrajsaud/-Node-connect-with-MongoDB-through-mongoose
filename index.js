import express from "express";

import userdata from "./users.json" with {type:'json'};

const app = express();

app.get("/", (req,res)=>{
    console.log(userdata);
    res.send(userdata)
    
})

app.get("/user/:id", (req,res)=>{
    const id = req.params.id;
    console.log(id);
    let filterData = userdata.filter((user)=>user.id==id)
    res.send(filterData)
    
})
app.get("/username/:name", (req,res)=>{
    const name = req.params.name;
    console.log(name);
    let filterData = userdata.filter((user)=>user.name.toLocaleLowerCase()==name.toLocaleLowerCase())
    res.send(filterData)
    
})
app.listen(3200)


