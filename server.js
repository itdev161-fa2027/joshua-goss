
import express from 'express';
import connectDatabase from './config/db.js';

const app = express();
connectDatabase();

// Middleware to parse JSON
app.use(express.json());

app.get('/', (req, res) => {
    res.send('http get request sent to root api endpoint');
});

// User registration endpoint
app.post('/api/users', (req, res) => {
    console.log(req.body);
    res.status(200).json(req.body);
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
