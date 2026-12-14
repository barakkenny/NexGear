import bcrypt from "bcrypt";
import type { Request, Response } from 'express';
import User from "../../models/auth.js";
import jwt from 'jsonwebtoken';

async function login(req: Request, res: Response) {
   try{
        const { email, password } = req.body;
        if(!email || !password){
            return res.status(400).json({
                success: false,
                message: "invalid user"
            })
        }

        const existingUser = await User.findOne({ email });
            if(!existingUser){
                return res.status(404).json({
                    success: false,
                    message: "Invalid email or password"
                })
            }

        const isPasswordValid = await bcrypt.compare(
            password,
            existingUser.password
        );

        if (!isPasswordValid) {
            return res.status(401).json({
                success: false,
                message: 'Invalid email or password'
            });
        }

        const JWT_SECRET = process.env.JWT_SECRET;

        if (!JWT_SECRET) {
            throw new Error('JWT_SECRET is not defined');
        }

        const token = jwt.sign({
            userId: existingUser._id.toString() 
         },
            JWT_SECRET,
            { expiresIn: '1d' }
        );

        return res.status(200).json({
            success: true,
            message: 'Login successful',
            data: {
                user: {
                    id: existingUser._id,
                    firstName: existingUser.firstName,
                    lastName: existingUser.lastName,
                    email: existingUser.email
                },
                token
            }
        });


   }catch (error) {
     return res.status(500).json({
            success: false,
            message: 'Unable to login'
        });
    }
 }

export default login