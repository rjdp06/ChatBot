import {z} from Zod;

// zod is lib that verify the parameters send by users

export const signupSchema = z.object({
    name : 
        z.string()
        .trim()
        .min(3, "Min length of name should be 3")
        .max(30, "Max length of name should be 30"),
    age : 
        z.number()
        .min(10, "Min age should be 10")
        .max(100, "Max age should be 100"),
    email : 
        z.preprocess(
            (value) => typeof value == "string" ? value.trim().toLowerCase() : "",
            z.email("Email must be valid")
        ),
    password : 
        z.string()
        .min(8)
        .max(30)
        .regex(/[A-Z]/, "Your password should have a capital letter.")
        .regex(/[a-z]/, "Your password should have a small letter")
        .regex(/[!@#$%^&*(){}:;?><+_-=/]/,"Your password should have a special character"),
    }); 
    
export const loginSchema = z.object({
    email : 
        z.preprocess( 
            (value) => typeof value == "string" ? value.trim().toLowerCase() : "",
            z.email("Email must be valid")
        ),
    password : 
        z.string()
        .min(8)
        .max(30)
        .regex(/[A-Z]/, "Your password should have a capital letter.")
        .regex(/[a-z]/, "Your password should have a small letter")
        .regex(/[!@#$%^&*(){}:;?><+_-=/]/,"Your password should have a special character"),
});