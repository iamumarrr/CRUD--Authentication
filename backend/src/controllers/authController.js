const User = require('../models/user');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const JWT_SECRET = process.env.JWT_SECRET || "dev_secret_key_change_me";

exports.register = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        if (!name || !email || !password) {
            return res.status(400).json({ message: "please provide all the fields" });
        }
        const existingUser = await User.findOne({email});
    if(existingUser){
        return res.json({message:"User  already exist"});
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({
        name,
        email,
        password:hashedPassword,
    });
    await user.save();

    res.json({message:"User registered successfully"});

} catch(error){
    res.status(500).json({message:"Internal server error",error:error.message});
}
};

exports.login = async (req, res) =>{
    try{
        const {email, password}=req.body;
        const user = await User.findOne({email});
        if(!user){
            return res.json({message:"User not found"});
        }
        const isMatch = await bcrypt.compare(password,user.password);
        if(!isMatch){
            return res.json({message:"Invalid credentials"}); 
        }
        const token  = jwt.sign(
            {id:user._id},
            JWT_SECRET,
            {expiresIn:"1h"}
        );

        res.json({
            message:"Login successfully",
            token
        });
    }catch(error){
        res.status(500).json({ message: "Internal server error", error: error.message });
    }
};
