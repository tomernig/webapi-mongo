require('dotenv').config();// הפעלת הפונקציה שמשלבת את משתני הסביבה מתוך הקובץ דוט איאנוי
const express=require('express');
const app=express();
const productRouter=require('./api/v1/routes/product');
const morgan=require('morgan');
const mongoose=require('mongoose');// קישור לספריית מונגוס

app.use(morgan('dev'));

app.use(express.json());// הוספת שכבה לטיפול בבקשות עם גוף בקידו של ג'ייסון
app.use(express.urlencoded());// הוספת שכבה לטיפול בבקשות עם גוף בקשה בקידוד של URL אנקודד

const mongoUser=process.env.MONGO_USER;
const mongoPass=process.env.MONGO_PASS;
const mongoServer=process.env.MONGO_SERVER;
// Connection String - מחרוזת התחברות
const mongoConnstr=`mongodb+srv://${mongoUser}:${mongoPass}@${mongoServer}/?appName=Ecomm`;
// פתיחת החיבור לבסיס הנתונים
mongoose.connect(mongoConnstr).then((stat)=>{
    console.log("Connected to MongoDB");
});

// http://localhost:5050/product
app.use('/product',productRouter);

module.exports=app;
