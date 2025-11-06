const bcrypt = require('bcrypt');
const User = require('../models/userModel');
const Product = require('../models/productModel')
const Category = require('../models/categoryModel')
const Order = require('../models/orderModel')


exports.login = async (req, res) => {
  const { email, password } = req.body;

  try {
    const admin = await User.findOne({ email, role: 'admin' });
    if (!admin) return res.json({ message: 'Admin not found' });

    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) return res.json({ message: 'Invalid password' });

    req.session.admin = { id: admin._id, role: 'admin' };
    res.json({ message: 'Admin Logged In' });

  } catch (error) {
    console.error('Admin Login Error:', error);
    res.status(500).json({ message: 'Server Error' });
  }
};

exports.logout = (req,res)=>{
if(req.session.admin){
  req.session.destroy(err=>{
    res.clearCookie('connect.sid')
    res.json({message:"Admin Logged Out"})
  })
}else{
  res.json({message:"No Admin"})
}
}


// get all users

exports.getAllUsers = async(req,res)=>{
  try {
    const users = await User.find({},{_id:0,name:1,email:1})
    res.json(users)
  } catch (error) {
    console.error();
    res.json({message:"Cannot get users"})
  }
}


// Add products

exports.addProducts = async(req,res)=>{
    try {
        const {name, description, price, categoryId} = req.body
        const imagePath = req.file ? `/uploads/${req.file.filename}` : null;

        const newProduct = new Product({name, description, price, category:categoryId, image:imagePath });
        await newProduct.save();

        res.json({message:"Product Added", product: newProduct})

    } catch (error) {
      console.error(error);
      
        res.json({message:"Cannot add product"})
    }
}
// get all products

exports.getAllProducts = async (req,res) =>{
  try {
    const products = await Product.find()
    res.json(products)
  } catch (error) {
    console.error(error);
    res.json({message:"Cannot Get Products"})
  }
}

// delete a product

exports.deleteProduct = async (req,res)=>{
  try {
    const { productName } = req.body
    await Product.deleteMany({name: productName})
    
    const product = await Product.find()
    res.json({message:"Product Deleted",product})

  } catch (error) {
    console.error(error);
    res.json({message:"Cannot Delete Product"})
  }
}

// Get all Categories

exports.getCategories = async (req,res)=>{
  try {
    const category = await Product.find({},{_id:0,category:1})
    res.json(category)
  } catch (error) {
    console.error(error);
    res.json({message:"Cannot Fetch Categories"})
  }
}

// update a Product 

exports.updateProduct = async (req,res)=>{
  try {
   const {name, description, price, category} = req.body
   const imagePath = req.file? `/uploads/${req.file.filename}` : null

   const updateData = {name, description, price, category}

   if(imagePath){
    updateData.image = imagePath
   }

   const updateProduct = await Product.findByIdAndUpdate(req.params.id,updateData,{new:true})

   if(!updateProduct) return res.json({message:"Product Not Found"})

    res.json({message:"Product Updated SuccessFully",product : updateProduct})
  } catch (error) {
    console.error(error);
    res.json({message:"Error Updating product"})
    
  }
}

// create Category

exports.addCategory = async(req,res)=>{
  try {
    const {name } = req.body

    const Exists = await Category.findOne({name: name})
    if(Exists) return res.json({message:"Category Already Exists"})

      const category = await Category.create({name})
      return res.json({message:"Category Created"})
  } catch (error) {
    console.error(error);
    res.json({message:"Error Creating Category"})
  }
}


// delete a category

exports.deleteCategory = async (req,res)=>{
  try {
    const categoryId = req.params.id

    const products = await Product.find({ category: categoryId})
    if(products.length > 0){
      return res.json({message:"Cannot Delete Category product Exists"})
    }

    const deleteCategory = await Category.findByIdAndDelete(categoryId)
    if(!deleteCategory){
      return res.json({message:"Category not found"})
    }

    res.json({message:"Category Deleted Succsessfully"})
  } catch (error) {
  console.error(error);
    res.json({message:"Error Deleting Category"})
  }
}

// order update

exports.updateStatus = async(req,res)=>{
  try {
    const orderId = req.params.id
    const {status} = req.body

    const order = await Order.findById(orderId)
    if(!order) return res.json({message:"Order Not Foun"})

      order.status = status
       await order.save()

       res.json({message:"Order Status Updated"})

  } catch (error) {
    console.error(error);
    res.json({message:"Error in Updating Status"})
  }
}

// get orders

exports.getOrders = async (req,res)=>{
  try {
    const orders = await Order.find()
    res.json(orders)
  } catch (error) {
    console.error(error);
    res.json({message:"error getting orders"})
  }
}

// Delete order

exports.deleteOrder = async (req,res)=>{
  try {
    const orderId = req.params.id

    const orderExists = await Order.find({_id:orderId})
    if(!orderExists) return res.json({message:"Order Id dosent exist"})

      await Order.deleteOne({_id:orderId})
      res.json({message:"Order Deleted"})
      
  } catch (error) {
    console.error(error);
    res.json({message:"Error deleting Orders"})
  }
}