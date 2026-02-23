const express = require('express');
const app = express();

app.use(express.json());

/* =========================
   Validation Middleware
========================= */
function validateInputs(req, res, next) {
    const { a, b } = req.body;

    // Check empty body
    if (!req.body || Object.keys(req.body).length === 0) {
        return res.status(400).json({
            success: false,
            message: "Request body cannot be empty"
        });
    }

    // Check missing inputs
    if (a === undefined || b === undefined) {
        return res.status(400).json({
            success: false,
            message: "Both 'a' and 'b' are required"
        });
    }

    // Check for number type
    if (typeof a !== "number" || typeof b !== "number") {
        return res.status(400).json({
            success: false,
            message: "Inputs must be valid numbers"
        });
    }

    next();
}

/* =========================
   Calculator Endpoints
========================= */

// Addition
app.post('/add', validateInputs, (req, res) => {
    const { a, b } = req.body;
    res.json({
        success: true,
        operation: "addition",
        result: a + b
    });
});

// Subtraction
app.post('/subtract', validateInputs, (req, res) => {
    const { a, b } = req.body;
    res.json({
        success: true,
        operation: "subtraction",
        result: a - b
    });
});

// Multiplication
app.post('/multiply', validateInputs, (req, res) => {
    const { a, b } = req.body;
    res.json({
        success: true,
        operation: "multiplication",
        result: a * b
    });
});

// Division
app.post('/divide', validateInputs, (req, res) => {
    const { a, b } = req.body;

    if (b === 0) {
        return res.status(400).json({
            success: false,
            message: "Division by zero is not allowed"
        });
    }

    res.json({
        success: true,
        operation: "division",
        result: a / b
    });
});

/* =========================
   Handle Invalid JSON
========================= */
app.use((err, req, res, next) => {
    if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
        return res.status(400).json({
            success: false,
            message: "Invalid JSON format"
        });
    }
    next();
});

/* =========================
   Handle Unknown Routes
========================= */
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found"
    });
});

/* =========================
   Start Server
========================= */
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Calculator API running on port ${PORT}`);
});