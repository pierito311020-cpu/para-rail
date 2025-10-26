import express from "express";
import conexion from "./db.js";
import dotenv from "dotenv";

dotenv.config();

const app=express();

app.get('/prueba',(req,res)=>{
    res.send('hola mundo');
});

app.get('/usuarios',(req,res)=>{
    const sql='SELECT * FROM usuarios';

    conexion.query(sql,(err,results)=>{
        if(!err){
            console.log(results);
        }
        else{
            console.log(err);
        }
    })

})

app.listen(3000,()=>{
    console.log('servidor corriendo');
})