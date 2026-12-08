const express = require("express");
const app = express();

app.get("/api/message", (req, res) => {
    res.json({
        message: "Backend connected successfully!"
    });
});

app.listen(3000, "0.0.0.0", () => {
    console.log("Backend running on port 3000");
});
