const express = require('express')
const dotenv = require('dotenv')
dotenv.config()
const db = require('./db')
const app = express()
app.use(express.json())

app.get("/users", async (req, res) => {
    const sql = "SELECT * FROM users"
    const [rows] = await db.execute(sql)
    res.json(rows)
})

app.get("/users/user_id/:user_id", async (req, res) => {
    const sql = "SELECT * FROM users WHERE user_id = ?"
    const [rows] = await db.execute(sql, [req.params.user_id])
    if (rows[0]) {
        res.json(rows[0])
    }
    else {
        res.json("user not found!!")
    }
})

app.get("/users/email/:email", async (req, res) => {
    const sql = "SELECT * FROM users WHERE email = ?"
    const [rows] = await db.execute(sql, [req.params.email])
    if (rows[0]) {
        res.json(rows[0])
    }
    else {
        res.json("user not found!!")
    }
})

app.post("/users", async (req, res) => {
    try {
        const { name, email, password, phone, designation, role } = req.body;
        const sql = "INSERT INTO users (name, email, password, phone, designation, role) VALUES (?, ?, ?, ?, ?, ?)";
        const [result] = await db.execute(sql, [name, email, password, phone, designation, role]);

        res.status(201).json({
            message: "User created successfully!",
            insertId: result.insertId
        });
    } catch (err) {
        console.log("ERROR !!!", err.message);
        res.status(500).json({ error: err.message });
    }
});

app.put("/users/:user_id", async (req, res) => {
    try {
        const { name, phone, designation } = req.body;
        const sql = "UPDATE users SET name = ?, phone = ?, designation = ? WHERE user_id = ?";
        const [result] = await db.execute(sql, [name, phone, designation, req.params.user_id]);

        if (result.affectedRows > 0) {
            res.json({ message: "User updated successfully!", affectedRows: result.affectedRows });
        } else {
            res.status(404).json("user not found!!");
        }
    } catch (err) {
        console.log("ERROR:", err.message);
        res.status(500).json({ error: err.message });
    }
});

app.patch("/users/status/:user_id", async (req, res) => {
    try {
        const { status } = req.body;
        const sql = "UPDATE users SET status = ? WHERE user_id = ?";
        const [result] = await db.execute(sql, [status, req.params.user_id]);

        if (result.affectedRows > 0) {
            res.json({ message: "Status updated successfully!", affectedRows: result.affectedRows });
        } else {
            res.status(404).json("user not found!!");
        }
    } catch (err) {
        console.log("ERROR:", err.message);
        res.status(500).json({ error: err.message });
    }
});


app.delete("/users/:user_id", async (req, res) => {
    try {
        const sql = "DELETE FROM users WHERE user_id = ?";
        const [result] = await db.execute(sql, [req.params.user_id]);

        if (result.affectedRows > 0) {
            res.json({ message: "User deleted successfully!", affectedRows: result.affectedRows });
        } else {
            res.status(404).json("user not found!!");
        }
    } catch (err) {
        console.log("ERROR!!", err.message);
        res.status(500).json({ error: err.message });
    }
});


app.listen(process.env.PORT, (err) => {
    console.log(`server started at port:${process.env.PORT}`)
})