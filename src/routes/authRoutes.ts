import express from 'express';
import register from '../controller/auth/userAuth.js'

const router = express.Router();
function authRoutes() {
    router.post('/register', register);
    return router;    
}

export default authRoutes;
