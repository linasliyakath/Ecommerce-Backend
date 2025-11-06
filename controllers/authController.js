const bcrypt = require('bcrypt');
const User = require('../models/userModel');


// user register
exports.register = async (req,res)=>{
 const {name, email, password} = req.body
 try {
  const userExists = await User.findOne({email})
  if(userExists) return res.json({message:"User Already Exists"})

    const hashedPass = await bcrypt.hash(password,10)
    const newUser = new User ({ name, email, password:hashedPass })
    await newUser.save()

    res.json({message:"User Registered"})

 } catch (error) {
  console.log('Error',error);
 }
}

// user login 

exports.login = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email })
    if (!user) return res.json({ message: 'User not found' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.json({ message: 'Invalid credentials' });

    req.session.user = { id: user.id, role:'user'};
    res.json({ message: 'User Logged In' });


  } catch (error) {
    console.error('User Login Error:', error);
    res.status(500).json({ message: 'Server Error' });
  }
}

exports.logout = (req,res)=>{
if(req.session.user){
  req.session.destroy(err=>{
    res.clearCookie('connect.sid')
    res.json({message:"User Logged Out"})
  })
}else{
  res.json({message:"No user"})
}
}