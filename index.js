import express from 'express';
import { MongoClient, ObjectId } from 'mongodb';
const dbName = "demoDB";
const url = "mongodb://localhost:27017";
const client = new MongoClient(url)



const app = express();
app.use(express.urlencoded({extended:true}))
app.use(express.json())
app.set("view engine", "ejs")

client.connect().then((connection) => {
    const db = connection.db(dbName);

    app.get("/api", async (req, res) => {
        const collection = db.collection("students")
        const students = await collection.find().toArray();
        res.send(students)
    })

    app.get("/ui", async (req, res) => {
        const collection = db.collection("students")
        const students = await collection.find().toArray();
        res.render('students', { students })
    })


    app.get("/add", (req, res) => {
        res.send(
    //         `<form action="/add-student" method="post">
    //     <input type="text" placeholder="enter you name" name="name"><br><br>
    //     <input type="text" placeholder="entehr you email" name="email"><br><br>
    //     <input type="text" placeholder="enter you age" name="age"><br><br>
    //     <button>add students</button>
    // </form>`
    'add-student'

            )
    })

    app.post("/add-student", async(req,res)=>{
          const collection = db.collection("students")
        const result = await collection.insertOne(req.body)
        console.log(result);
        res.send("data saved")
        
        
    })

    // post API for save data in mongodb

    app.post("/add-student-api", async(req,res)=>{
        console.log(req.body);
        const {name, age,gmail} = req.body;

        if(!name || !gmail || !age){
            res.send({message: "operation failed", success:false});
        }

        const collection = db.collection("students")
        const result = await collection.insertOne(req.body)
        
        res.send({message: "operation success",success:true, result: result});
    })

    //Delete API for delete data in MongoDB

    app.delete("/delete/:id",async(req,res)=>{
        console.log(req.params.id);
        const collection = db.collection("students");
        const result = await collection.deleteOne({_id: new ObjectId(req.params.id)});
        if(result){
            res.send({
                message: "student data deleted",
                success: true
            })
        }else{
            res.send({
                message: "student data not deleted , try after somitime",
                success: false
            })
        }
        res.send("working")
        
    })


    app.get("/ui/delete/:id",async(req,res)=>{
        console.log(req.params.id);
        const collection = db.collection("students");
        const result = await collection.deleteOne({_id: new ObjectId(req.params.id)});
        if(result){
           res.send("<h1> student recorded deleted</h1>")
        }else{
             res.send("<h1> student recorded not deleted</h1>")
        }
        
       
        
    })

    // Populate data with API in form/updatae

    app.get("/ui/student/:id", async(req,res)=>{
        const id = req.params.id;
        console.log(id);
        const collection = db.collection("students");
        const result = await collection.findOne({_id: new ObjectId(req.params.id)})
        res.render('update-student', {result})
        
    })

    app.get("/ui/student/:id", async(req,res)=>{
        const id = req.params.id;
        console.log(id);
        const collection = db.collection("students");
        const result = await collection.findOne({_id: new ObjectId(req.params.id)})
        res.send({
            message: 'data fetched',
            success: true,
            result: result
        })
    })



})


app.listen(3200);


