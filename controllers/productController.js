const Product = require('../models/productModel')



// get all products

exports.getAllProducts = async (req,res)=>{
    try {
        const products = await Product.find()
        res.json(products)
    } catch (error) {
        res.json({message:"Error Fetching Products"})
    }
}

// Get products by ID

exports.getProductById = async (req,res) =>{
    try {
        const product = await Product.findById(req.params.id)
         if(!product) return res.json({message:"Product Not Found!"})
            res.json(product)
    } catch (error) {
        console.log('Fetching By Id error',error)        
    }
}

// get categories 

exports.getCategories = async (req,res)=>{
    try {
        const category = await Product.distinct('category')
        res.json(category)
    } catch (error) {
        res.json({message:"Error Getting Categories"})
    }
}

// 

exports.getProductsByCategory = async (req,res)=>{
    try {
        const {category } = req.query
        let products 

        if(category){
            products = await Product.find({category})
        }else{
            products = await Product.find()
        }

        res.json(products)
    } catch (error) {
        console.error(error);
        res.json({message:"product fetching error"})
    }
}