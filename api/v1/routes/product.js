const router=require('express').Router();// יצירת אובייקט של ראוטר
const {getAllProducts,getProductById,addProduct,deleteProductById,updateProductById}=require('../controllers/product');

router.get('/',getAllProducts);// הגדרת ניתוב לבקשה שיטת גט לנתיב /product
router.get('/:id',getProductById);
router.post('/',addProduct);
router.put('/:id',updateProductById);
router.delete('/:id',deleteProductById);

module.exports=router;
