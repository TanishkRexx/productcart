import express from 'express';
import dotenv from 'dotenv';
import { connectDB } from './database/db.js';

import productRoutes from './routes/ProductRoute.js';

dotenv.config();

const PORT = process.env.PORT || 5000;

const app = express();

app.use(express.json()); // middleware allows us to accept json data in req.body

app.use("/api/products",productRoutes);

app.listen(PORT , ()=>{
    connectDB();
    console.log("Server started at localhost-"+ PORT);
});

