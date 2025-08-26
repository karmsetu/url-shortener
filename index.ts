import express from 'express';
import userRouter from './routes/user.routes';
const PORT = process.env.PORT ?? 8000;

const app = express();
app.use(express.json());

app.use('/users', userRouter);

app.get('/', (req, res) => {
    res.send('hello');
});

app.listen(PORT, () => console.log(`server is running on ${PORT}`));
