const express = require('express');
const app = express();
let keys = new Set();

app.get('/gen', (req, res) => {
    const newKey = "KEY-" + Math.random().toString(36).substring(2, 8).toUpperCase();
    keys.add(newKey);
    res.send("Your New Key: " + newKey);
});

app.get('/verify/:key', (req, res) => {
    if (keys.has(req.params.key)) {
        keys.delete(req.params.key); // One-time use!
        res.json({ success: true });
    } else {
        res.json({ success: false });
    }
});

app.listen(3000);
