import express, { Router } from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import { AppRoute } from './AppRoute';
import asyncHandler from './middlewares/asyncHandler';
dotenv.config();
const app = express();
app.use(cors({
    origin: "http://localhost:3001", // Đúng cổng frontend
    methods: "GET,POST,PUT,DELETE",
    credentials: true
}));

app.use(express.json());
express.urlencoded({extended:true}) // express.urlencoded({extended:true}) code ban đầu

app.get('/', (req, res) => {
    res.send('hí lu nhưxng người ăn iemmmm');
})

AppRoute(app);
const port = process?.env?.PORT ?? 3000;
// http://localhost:3000/
app.listen(port, () => {
    console.log(`Example app on port http://localhost:${port}`);
})
