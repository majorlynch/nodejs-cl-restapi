import express from 'express';
import userRoutes from  './routes/userRoutes.js';

const app = express();

const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use('/api/users', userRoutes);

app.get('/api/health', (req, res) => {
    res.json({ status: 'Up' })
});

app.listen(PORT, () => {
    console.log(`server is up and running on port ${PORT}`);
});
