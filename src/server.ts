import express, { Application } from 'express';
import cors from 'cors';
import { errorHandler } from './_middleware/errorHandler';
import { db } from './_helpers/db';
import userController from './users/user.controller';
import apiRouter from './api';

const app: Application = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

app.use('/users', userController);
app.use('/api', apiRouter);

app.use(errorHandler);

const port = process.env.NODE_ENV === 'production' ? (process.env.PORT || 80) : 4000;

db.initialize()
    .then(() => {
        console.log("DB initialized"); 
        app.listen(port, () => {
            console.log(`✅ Server running on http://localhost:${port}`);
        });
    });