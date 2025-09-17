const express = require('express')

const app= express();

app.get('/',(req,res)=>{
    res.send('Hello world, its jere')
})

app.use((req,res,next)=>{
    console.log(`${req.method} ${req.url}`);
    next()
})

app.get('/about',(req,res)=>{
    res.send('this is the about page')
})

app.get('/contact',(req,res)=>{
    res.send('this is contact page')
})
//route parameter
app.get('/user/:id',(req,res)=>{
    res.send(`user id: ${req.params.id}`);
})
//query parameter
app.get('/search',(req,res)=>{
    res.send(`Search Query: ${req.query.q}`)
})

//REST APi




 


app.listen(3000,()=>{
    console.log('server is running on port 3000')
})