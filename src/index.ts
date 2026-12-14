import dotenv from 'dotenv';
import express from 'express';
import connectDB from './config/db.js';
import authRoutes from './routes/authRoutes.js'

dotenv.config();
const app = express();

app.use(express.json());

app.use('/api/auth', authRoutes)

async function server(){
    const PORT = process.env.PORT
    await connectDB(process.env.MONGO_URI!)

    app.listen(PORT, ()=> {
        console.log(`Server listening at port ${PORT}`)
    })
}

server()