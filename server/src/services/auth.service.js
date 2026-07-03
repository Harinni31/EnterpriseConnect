const bcrypt = require("bcrypt");

const User = require("../models/user.model");

const generateToken = require("../utils/jwt");

const registerUser = async (userData) => {

    const {

        name,
        username,
        email,
        password

    } = userData;

    const emailExists = await User.findUserByEmail(email);

    if (emailExists) {

        throw new Error("Email already registered");

    }

    const usernameExists = await User.findUserByUsername(username);

    if (usernameExists) {

        throw new Error("Username already taken");

    }

    const hashedPassword = await bcrypt.hash(password,10);

    await User.createUser({

        name,
        username,
        email,
        password:hashedPassword

    });

    return {

        success:true,

        message:"User registered successfully"

    };

};

const loginUser = async ({email,password})=>{

    const user=await User.findUserByEmail(email);

    if(!user){

        throw new Error("Invalid email or password");

    }

    const match=await bcrypt.compare(password,user.password);

    if(!match){

        throw new Error("Invalid email or password");

    }

    const token=generateToken(user);

    return{

        success:true,

        token,

        user:{

            id:user.id,

            name:user.name,

            username:user.username,

            email:user.email,

            role:user.role

        }

    };

};

module.exports={

    registerUser,

    loginUser

};