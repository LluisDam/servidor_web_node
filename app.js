require('dotenv').config();
const express=require('express')
const app=express();
app.get('/',(req,res)=>{
    res.send(`escuchando en el puerto ${process.env.SECRET}`)
})
module.exports=app;
