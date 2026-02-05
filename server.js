import myexpress from 'express'
import mysql from 'mysql'
import dotenv from 'dotenv'
import bp from 'body-parser'

dotenv.config()

const app =myexpress()

app.use(bp.json())

const mydb = mysql.createConnection({
    
    Host: process.env.HOST,
    user:process.env.USER,
    password:process.env.PASSWORD,
    database:process.env.DaTABASE
})

mydb.connect(function(err){
    if(err) throw new Error(err)
        console.log('mysql connected with database')
})

app.get("/",function(req,res){
    res.send('welcome to myweb')
})

app.get("/student",function(req,res){
    mydb.query('select * from student', (err,result)=>{
        if(err) throw new Error(err)
        res.json({message:'get all students', result})
    })
})

app.get("/student/:id",function(req,res){
    const id =req.params.id
    mydb.query('select * from student where id=?',[id],(err,result)=>{
        if(err) throw new Error(err)
            res.json({message:'got student', result})
    })
})

app.post("/student", function(req,res){
    const {name,email,age} =req.body
    mydb.query('insert into student (name,email,age) values(?,?,?)',[name,email,age], (err,result)=>{
        if(err) throw new Error(err)
            res.json({message:'student inserted', result})
    })
})

app.put("/student/:id",function(req,res){
    const id =req.params.id
    const {name,email,age} = req.body
    mydb.query('update student set name=?,email=?,age=? where id=? ',[name,email,age,id],(err,result)=>{
        if(err) throw new Error(err)
            res.json({message:'student updated', result})
    })
})

app.delete("/student/:id",function(req,res){
    const id =req.params.id
    mydb.query('delete from student where id=?',[id],(err,result)=>{
        if(err) throw new Error(err)
            res.json({message:'student deleted', result})
    })
})


app.listen(process.env.PORT,function(){
    console.log('my server is running on port 7000')
})