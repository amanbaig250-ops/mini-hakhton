const express = require("express");
const cors = require("cors");

const app = express();

const PORT = 5000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        message: "Fake API is working!"
    });
});

app.get("/api/products", (req, res) => {
    res.json([
        {
            id: 1,
            name: "Laptop",
            price: 80000
        },
        {
            id: 2,
            name: "Mobile",
            price: 45000
        }
    ]);
});

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Fake API running on http://localhost:${PORT}`);
});
mongoose
    .connect(process.env.MONGO_URI)
    .then(() => {
        console.log("✅ MongoDB Connected Successfully");

        app.listen(PORT, () => {
            console.log(`🚀 Server running on http://localhost:${PORT}`);
        });
    })
    .catch((error) => {
        console.log("❌ MongoDB Connection Failed");
        console.log(error.message);
    });