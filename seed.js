const mongoose = require("mongoose");
const Product = require("./models/product");
require("dotenv").config();

/* ---------------- DB CONNECT ---------------- */
mongoose.connect(process.env.MONGO_URL)
.then(() => console.log("MongoDB Connected"))
.catch((err) => console.log("DB Error:", err));

/* ---------------- PRODUCT DATA ---------------- */
const products = [
    {
        name: "Shoes",
        price: 1999,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff"
    },
    {
        name: "Watch",
        price: 2999,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30"
    },
    {
        name: "Headphones",
        price: 1499,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e"
    },
    {
        name: "Laptop",
        price: 54999,
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853"
    },
    {
        name: "Mobile Phone",
        price: 15999,
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9"
    }
];

/* ---------------- SEED FUNCTION ---------------- */
async function seedData() {
    try {
        // Clear old data
        await Product.deleteMany();

        // Insert new data
        await Product.insertMany(products);

        console.log("✅ Products Added Successfully");

    } catch (error) {
        console.log("❌ Seed Error:", error);
    } finally {
        mongoose.connection.close();
    }
}

seedData();