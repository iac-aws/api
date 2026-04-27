const express = require('express');
const app = express();

app.use((req, res, next) => {
    const start = Date.now();
    res.on('finish', () => {
        console.log(`${req.method} ${req.originalUrl} ${res.statusCode} ${Date.now() - start}ms`);
    });
    next();
});

const vehicles = [
    { id: 'a3f1c2d4e5b6a7f8c9d0e1f2a3b4c5d6', name: 'Tesla Model S' },
    { id: 'b4e2d3c5f6a7b8c9d0e1f2a3b4c5d6e7', name: 'Ford F-150' },
    { id: 'c5f3e4d6a7b8c9d0e1f2a3b4c5d6e7f8', name: 'Toyota Camry' },
];

app.get('/api/v1/vehicles', (req, res) => {
    return res.json(vehicles);
});

app.get('/health', (req, res) => res.status(200).send('OK'));


app.listen(3000, () => console.log('Running on port 3000'));