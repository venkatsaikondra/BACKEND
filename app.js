const express=require('express')
const app=express()
const morgan=require('morgan')

const userModel=require('./models/user')
const dbConnection=require('./config/db')
app.use(morgan('dev'))
app.set('view engine','ejs')
app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use((req,res,next)=>{
    console.log('This is middleware')
    return next()
})
app.get('/',(req,res)=>{
    res.render('index')
})
app.post('/get-form-data',(req,res)=>{
    console.log(req.body)
    res.send('data received')
})

app.listen(3000)