const Product = require("../models/productModel");


const addProductData = async(req, res)=>{
    try{
        const {productName,description,price,quantity}=req.body;

        const productData = await Product.create({
            productName,
            description,
            price,
            quantity
        })

        console.log(productData);
        res.status(201).send(`data is created`)
    }catch(err){
        res.status(500).send("Something went wrong.")
    }
}



const getProductData = async(req, res)=>{
    try{
        const productData = await Product.findAll();

        console.log(productData);
        res.status(201).send(productData);
    }catch(err){
        res.status(500).send("Something went wrong.")
    }
}


const editProductQuantity = async(req, res)=>{
    const {id} = req.params;
    const {quantity} = req.body;
    console.log(id);
    try{
        const productData = await Product.findByPk(id);
        if(!productData){
            return res.status(404).send({message:"product not found"});
        }


        if( productData.quantity >= quantity){
            productData.quantity = productData.quantity - quantity;
            productData.save();
            console.log("data edit successfully:",productData);
            res.status(200).send(`data edit successfully : ${productData}`);
        }else{
            
            res.status(200).send(`product not found`);
        }

    
        
    }catch(err){
        res.status(500).send("Something went wrong.")
    }
}


module.exports={
    addProductData,
    getProductData,
    editProductQuantity
    
}