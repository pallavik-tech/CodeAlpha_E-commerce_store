// server.js

const express = require("express");
const path = require("path");
const mongoose = require("mongoose");
const session = require("express-session");

require("dotenv").config();

const Product = require("./models/Product");
const User = require("./models/User");

const app = express();

/* ---------------- MIDDLEWARE ---------------- */

app.set("view engine", "ejs");

app.use(express.static(path.join(__dirname, "public")));

app.use(express.urlencoded({ extended: true }));

app.use(session({
    secret: "appu_store_secret",
    resave: false,
    saveUninitialized: true
}));

/* ---------------- DATABASE ---------------- */

mongoose.connect(process.env.MONGO_URL)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

/* ---------------- HOME PAGE ---------------- */

app.get("/", async (req, res) => {

    const products = await Product.find();

    res.render("index", { products });
});

/* ---------------- PRODUCT DETAILS ---------------- */

app.get("/product/:id", async (req, res) => {

    const product = await Product.findById(req.params.id);

    res.render("product", { product });
});

/* ---------------- ADD TO CART ---------------- */

app.get("/add-to-cart/:id", async (req, res) => {

    let cart = req.session.cart || [];

    const product = await Product.findById(req.params.id);

    cart.push(product);

    req.session.cart = cart;

    res.redirect("/cart");
});

/* ---------------- CART PAGE ---------------- */

app.get("/cart", (req, res) => {

    res.render("cart", {
        cart: req.session.cart || []
    });
});

/* ---------------- LOGIN ---------------- */

app.get("/login", (req, res) => {

    res.render("login");
});

app.post("/login", async (req, res) => {

    const { email, password } = req.body;

    const user = await User.findOne({
        email,
        password
    });

    if(user){
        res.send("✅ Login Successful");
    } else {
        res.send("❌ Invalid Email or Password");
    }
});

/* ---------------- REGISTER ---------------- */

app.get("/register", (req, res) => {

    res.render("register");
});

app.post("/register", async (req, res) => {

    const { name, email, password } = req.body;

    const newUser = new User({
        name,
        email,
        password
    });

    await newUser.save();

    res.send("✅ Registration Successful");
});

/* ---------------- CHECKOUT ---------------- */

app.get("/checkout", (req, res) => {

    req.session.cart = [];

    res.send("✅ Order Placed Successfully");
});

/* ---------------- SERVER ---------------- */

app.listen(3000, () => {
    console.log("Server running on port 3000");
});