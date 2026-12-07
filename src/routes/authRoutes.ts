import express from 'express';
import register from '../controller/auth/userAuth.js'
import validation from "../middlewares/authMiddleware.js"
import { authSchemaValidation } from "../validations/authValidation.js";

const router = express.Router();
 
router.post('/register', validation(authSchemaValidation), register);

export default router;
