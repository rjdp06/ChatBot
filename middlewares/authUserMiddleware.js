import jwt from "jsonwebtoken"
import User from "../model/userSchema.js";

const authUserMiddleware = async (req, res) =>{
    try{
        const {token} = req.cookies;
        const payload = jwt.verify(token, process.env.JWT_SECRET);

        const existingUser = await User.findOne(payload.id);

        if (!existingUser){
            return res.status(404).json({
                message : "User doesn't exists"
            })
        }

        req.user = existingUser;
        next();

    }
    catch(err){
        console.log(err);
        res.status(500).json({message : "Internal server error."});
    }
}

export default authUserMiddleware;