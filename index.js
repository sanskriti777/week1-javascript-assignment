const express = require("express");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.send("Hello Sanskriti!");
});

app.get("/about", (req, res) => {
    res.send("This is About Page");
});

app.get("/contact", (req, res) => {
    res.send("Contact Me");
});

app.get("/profile", (req, res) => {
    res.json({
        name: "Sanskriti Keshari",
        role: "MERN Stack Intern",
        company: "WDC"
    });
});

app.post("/student", (req, res) => {
    const student = req.body;

    res.json({
        message: "Student data received successfully",
        data: student
    });
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});