const Product=require('../models/product');// ייבוא המודל של מוצר

let obj={
    // קבלת כל המוצרים
    getAllProducts:(req,res)=>{
        Product.find().then((data)=>{
            return res.status(200).json(data);
        });
    },
    // קבלת מוצר לפי קוד
    getProductById:(req,res)=>{
        let id=req.params.id;
        Product.findOne({pid:id}).then((data)=>{
            return res.status(200).json(data);
        });
    },
    // עדכון מוצר לפי קוד
    updateProductById:(req,res)=>{
        let id=req.params.id;
        let updatedData=req.body;
        Product.updateOne({pid:id},updatedData).then((result)=>{
            return res.status(200).json({message:`Product ${id} updated`});
        });
    },
    // מחיקת מוצר לפי קוד
    deleteProductById:(req,res)=>{
        let id=req.params.id;
        Product.deleteOne({pid:id}).then((result)=>{
            return res.status(200).json({message:`Product ${id} deleted`});
        });
    },
    // הוספת מוצר חדש
    addProduct:(req,res)=>{
        let newProduct=new Product({
            pid:req.body.pid,
            price:req.body.price,
            pname:req.body.pname
        });
        newProduct.save().then((result)=>{
            return res.status(201).json({message:`Product added`,product:result});
        });
    }
};

module.exports=obj;
