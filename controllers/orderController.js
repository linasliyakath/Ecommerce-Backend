const Order = require('../models/orderModel');
const Cart = require('../models/cartModel');

exports.createOrder = async (req, res) => {
  try {
    const userId = req.session.user.id;
    const { name, address, phone } = req.body;


    const cart = await Cart.findOne({ userId }).populate('items.productId');

        if (!cart || cart.items.length === 0) {
      return res.status(400).json({ message: 'Your cart is empty' });
    }

    const totalAmount = cart.items.reduce(
      (sum, item) => sum + item.productId.price * item.quantity,
      0
    );

    const newOrder = new Order({
      user: userId,
      items: cart.items.map(item => ({
        product: item.productId.id,
        quantity: item.quantity
      })),
      shippingInfo: { name, address, phone },
      totalAmount
    });

    await newOrder.save();

    cart.items = [];
    await cart.save();

    res.json({ message: 'Order placed successfully', order: newOrder });
  } catch (error) {
    console.error('Error creating order:', error);
    res.status(500).json({ message: 'Cannot create order' });
  }
};

// get orders

exports.getOrders = async (req, res) => {
  try {
    const userId = req.session.user.id;
    const orders = await Order.find({ user: userId }).populate('items.product');
    res.json(orders);
  } catch (error) {
    console.error('Error fetching orders:', error); // ✅ log actual  
    res.status(500).json({ message: 'Cannot Fetch Orders' });
  }
};

exports.getOrderById = async(req,res)=>{
    try {
        const userId = req.session.user.id
        const order = await Order.findOne({_id:req.params.id, user: userId}).populate('items.product')

        if(!order) return res.json({message:"Order NOt Found"})

            res.json(order)

    } catch (error) {
        console.error(error);
        res.json({message:"Error Fetching Orders BY "})
        
    }
}