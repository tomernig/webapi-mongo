const mongoose=require('mongoose');// קישור לספריית מונגוס

// ניצור סכימה- שזה מבנה עבור מוצר
const productSchema=new mongoose.Schema({
    pid:Number,
    price:Number,
    pname:String
});

// כעת ניצור מודל עבור מוצר- שזה החיבור של הסכימה יחד עם הטבלה בבסיס הנתונים
// הפונקציה מקבלת שני פרמטרים, הראשון שם הטבלה בבסיס הנתונים והשני את הסכימה (תבנית) איתה נעבוד מול הטבלה בבסיס הנתונים
const Product=mongoose.model('products',productSchema);

module.exports=Product;
