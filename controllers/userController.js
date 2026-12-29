import User from "../model/userSchema.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import { signupSchema, loginSchema } from "../validators/userValidators.js";

// login
export const login = async(req, res) =>{
    try{
        const result = loginSchema.safeParse(req.body);

        if (!result.success){
            return res.status(400).json({
                message : result.error.issues[0].message
            });
        }

        const {email, password} = req.body;

        if (!email || !password){
            return res.status(400).json({
                message : "Email or password missing."
            });
        }
        // verify the password
        const existingUser = await User.findOne({email});
        if (!existingUser){
            return res.status(401).json({
                message : "Invalid Credentials"
            })
        }
        // Match the password
        const isMatch = await bcrypt.compare(password, existingUser.password);

        if (!isMatch){
            return res.status(401).json({message : "Invalid credentials"});
        }

        const token = createToken(existingUser._id, email);
        res.cookie("token", token, cookiesOption);
        res.status(200).json({
            message : "User LoggedIn Successfully",
            name : existingUser.name,
            age : existingUser.age,
            email : existingUser.email,
            usage : existingUser.usage
        })

    }
    catch(err){
        console.log(err);
        res.status(500).json({message : "Internal Server Error"});
    }
}

// logout
export const logout = async(req, res) =>{
    res.clearCookie("token",{
        httpOnly : true,
        secure : false
    });

    res.status(200).json({
        message : "User Logged Out Successfully"
    })
}

// signup

const createToken = (id, email) => {
    if (!process.env.JWT_SECRET){
        throw new Error("JWT Secret key is Missing.");
    }
    const token = jwt.sign({id,email}, process.env.JWT_SECRET, {expiresIn : "1h"});
    return token;
}

const cookiesOption = {
    httpOnly : true,
    secure : false,
    maxAge : 60*60*1000
}

export const signup = async(req, res) =>{
    try{
        // validating data using zod schema

        const result = signupSchema.safeParse(req.body);

        if (!result.success){
            return res.status(400).json({
                message : result.error.issues[0].message
            });
        }

        const { name, age, email, password} = result.data;

        // check email already exists?

        const user = await User.findOne({email});
        if (user){
            return res.status(409).json({
                message : "Email ID already exist"
            });
        }

        // hashing password and creating user
        const hashPassword = await bcrypt.hash(password,12);

        const userCreated = await User.create({
            name,
            age,
            email,
            password : hashPassword
        });

        // creating token , id, email : payload

        const token = createToken(userCreated._id, email);

        res.cookie("token", token, cookiesOption);

        res.status(201).json({
            message : "User created successfully",
            name,
            age,
            email
        });

    }
    catch(err){
        console.log(err);
        res.status(500).json({
            message : "Internal Server error"
        });
    }
}

// profile
// export const profile = async(req, res) =>{
//      try{
//         const {email} = req.body;

//         if (!email){
//             return res.status(400).json({message : "Missing Email"})
//         }
        
//         const existingUser = await User.findOne({email});
        
//         if (!existingUser){
//             return res.status(401).json({message : "Invalid Email"})
//         }

//         res.status(200).json({
//             name : existingUser.name,
//             age : existingUser.age,
//             usage : existingUser.usage,
//             email : existingUser.email
//         })
//      }
//      catch(err){
//         console.log(err);
//         res.status(500).json({
//             message : "Internal Server Error"
//         });
//      }
// }

export const profile = async (req, res) => {
    try{
        res.status(200).json({
            name : req.user.name,
            age : req.user.name,
            usage : req.user.usage,
            email : req.user.email
        })
    }
    catch(err){
        console.log(err);
        res.status(500).json({
            message : "Internal Server Error"
        });
    }
}