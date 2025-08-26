import express from 'express';
import userRouter from './routes/user.routes';
import urlsRouter from './routes/urls.routes';
import { authenticationMiddleware } from './middlewares/auth.middleware';
const PORT = process.env.PORT ?? 8000;

const app = express();
app.use(express.json());
app.use(authenticationMiddleware);

app.use('/users', userRouter);
app.use(urlsRouter);

app.get('/', (req, res) => {
    res.send('hello');
});

app.listen(PORT, () => console.log(`server is running on ${PORT}`));
