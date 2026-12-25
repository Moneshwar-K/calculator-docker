const express = require("express");

const app = express();

app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
    res.sendFile(__dirname + "/index.html");
});

app.post("/calculate", (req, res) => {

    let a = Number(req.body.num1);
    let b = Number(req.body.num2);
    let op = req.body.operator;

    let result;

    switch (op) {
        case "+":
            result = a + b;
            break;

        case "-":
            result = a - b;
            break;

        case "*":
            result = a * b;
            break;

        case "/":
            result = b !== 0 ? a / b : "Cannot divide by zero";
            break;
    }

    res.send("Result: " + result);

});

app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});