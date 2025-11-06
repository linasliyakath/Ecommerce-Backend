const Cart = require('../models/cartModel')
const Product = require('../models/productModel')

// Get Cart Items

exports.getCart = async (req,res)=>{
    try {
        const cartItems = await Cart.find()
        res.json(cartItems)
    } catch (error) {
     res.json({message:"cannot get cart"})
    }
}


// add items to cart
exports.addToCArt = async (req,res)=>{
    try {
        const userId = req.session.user.id;
        const {productId, quantity} = req.body
            

        let cart = await Cart.findOne({userId})

        if(!cart){
            cart = new Cart ({userId, items:[{productId , quantity}]})
        }else{
            const item = cart.items.find(i=> i.productId.toString()=== productId)
            if(item) item.quantity += quantity
            else cart.items.push({productId,quantity})
        }

        await cart.save()
        res.json({message:"Added to Cart"})
    } catch (error) {
        console.log(error);
    }
}
// Update Cart Items

exports.updateCartItems = async (req,res)=>{
    try {
        const userId = req.session.user.id
        const {productId, quantity} = req.body

        const cart = await Cart.findOne({ userId })
        if(!cart) return res.json({message:"Cart Error"})

            const item = cart.items.find(i=> i.productId.toString() === productId)
            if(!item) return res.json({message:"Item not Foound in Cart"})

                item.quantity = quantity
                await cart.save()

                res.json({message:"Quantity updated",cart})
    } catch (error) {
        
        res.json({message:"Error Updating Quantity",error})
    }
}

// remove items from cart 


exports.removeItems = async (req,res)=>{
    try {
      const userId = req.session.user.id
      const {productId} = req.body

      const cart = await Cart.findOne({ userId })
      if(!cart) return res.json({message:"not found"})

        cart.items = cart.items.filter(i=> i.productId.toString() !== productId )
        await cart.save()

        res.json({message:"item removed"})
    } catch (error) {
        res.json({message:"cart removing error"})
    }
}


