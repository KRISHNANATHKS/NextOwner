const express = require('express')
const app = express()

app.get('/',(req,res)=>
    {res.send("Welcome to NextOwner Server")})

app.listen(3000,()=>{
    console.log("Server Successfully Running on Port 3000")
})