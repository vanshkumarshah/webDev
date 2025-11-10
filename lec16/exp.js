import express from 'express';
const app=express();
app.get('/',(req,res)=>{
    res.send('<h1 style="color:orange">hello world</h1>');
})
app.listen(4444);

