
import express from 'express';
import connectDatabase from './config/db.js';
import { check, validationResult } from 'express-validator';

const app = express();
connectDatabase();

// Middleware to parse JSON
app.use(express.json());

app.get('/', (req, res) => {
    res.send('http get request sent to root api endpoint');
});

// User registration endpoint
app.post(
    '/api/users',
    [
        check('name', 'Name is required').not().isEmpty(),
        check('email', 'Please include a valid email').isEmail(),
        check('password', 'Password is required').not().isEmpty()
    ],
    (req, res) => {
        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        res.status(200).json(req.body);
    }
);

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
