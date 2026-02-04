// initialize and created instances
const express = require("express");
const app = express();

// server running on port 3000
app.listen(3000, (req, res) => {
    console.log('Server running on http://localhost:3000');
})

// default middleware
app.use(express.json())
app.use((req, res, next) => {
    // We wait for the response to 'finish' before logging
    res.on('finish', () => {
        console.log(`[${new Date().toISOString()}] - ${req.method} - ${req.url} - Status: ${res.statusCode}`);
    });
    next();
});

// Validation middlewares
const validationMiddleware = (req, res, next) => {
    try {
        const required = ['id', 'firstName', 'lastName', 'hobby']
        const missing = required.filter(r => !req.body[r])
        if (missing.length > 0) res.status(400).json({ error: `Missing ${missing.join(', ')}` });
        next()
    } catch (err) {
        res.status(400).json({ error: "Internal Server Error during validation" })
    }
}

// initial values for verification/testing
let users = [
    { id: 1, firstName: "hrishikesh", lastName: "H", hobby: "swimming" },
]

// root
app.get('/', (req, res) => {
    res.status(200).json({ message: "Connected successfully!" })
})

// GET request for /usersj
app.get('/users', (req, res) => {
    res.status(200).json({ message: "Users fetched successfully!" })
})

// GET request for getting specific user at /users/:id
app.get('/users/:id', (req, res) => {
    const user = users.find(u => u.id === parseInt(req.params.id))
    if (!user) return res.status(404).send('User not found')
    res.status(200).json({ message: "Users fetched successfully!" })
})

// POST request for adding user at /user
app.post('/user', validationMiddleware, (req, res) => {
    const new_user = { ...req.body }
    users.push(new_user)
    res.status(201).json({ message: "User added successfully!", users })
})

// PUT request (to edit data) at /user
app.put('/user/:id', validationMiddleware, (req, res) => {
    const user = users.find(u => u.id === parseInt(req.params.id))
    if (!user) return res.status(404).json({ message: "User not found with this id" })

    // extract all keys from req.body
    const keys = Object.keys(req.body)

    // replace values or create new key-value
    keys.forEach(key => {
        user[key] = req.body[key]
    })
    res.status(200).json({ message: "User updated successfully!", users})
})

// DELETE request to delete user at /user/:id
app.delete('/user/:id', (req, res) => {
    users = users.filter(u => u.id !== parseInt(req.params.id))
    res.status(204).json({ message: "User deleted successfully!", users })
})