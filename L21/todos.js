const fs = require('node:fs/promises');
const express = require('express');
const app = express();
const { v4: uuid } = require('uuid');
const PORT = 4444;
const path = require('path');
app.set('view engine', 'hbs');
app.use(express.static(path.join(__dirname, 'static')));
app.use(express.urlencoded({ extended: true }));

async function writeData(data){
    try{
        await 
    }
}






class todos{
    static async addTodo(task,description){
        try{
            let todos= await getData();
            console.log(todos);
            let newtodo= await getData();
            return tudos;
        }catch(error){
            throw new Error("unable to fetch all todos");
        }
    }
    static async getTodo(id){
        try{
            let todos = await getData();
            todos=todos.filter(todo=>todo.id!=id);
            return todos[0];
        }catch(error){
            throw new Error("unable to fetch single catch");
        }
    }
    static async deleteTodo(id){
        try{
            let todos=await 
        }
    app.get('delete-todo/:id',async(req,res)=>{
        const {id}=req 
    })
    }
}