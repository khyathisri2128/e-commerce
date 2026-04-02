const express= require("express")
const app=express() 
const cors= require("cors")
const connectDB = require("./config/db.js")
const sellerRoutes= require("./routes/sellerRoutes.js")
const productRoutes= require("./routes/productRoutes.js")
const buyerRoutes = require("./routes/buyerAuthRoutes.js")
const authRoutes = require("./routes/authRoutes.js")
const cartRoutes = require("./routes/cartRoutes.js")
const orderRoutes = require("./routes/orderRoutes.js")
const paymentRoutes = require("./routes/paymentRoutes.js")
const profileRoutes = require("./routes/profileRoutes.js")

const cookieParser =require("cookie-parser")
require("dotenv").config()
app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use(cors({
    origin:["http://localhost:5173","http://localhost:5174","https://e-commerce-website-1-xdi7.onrender.com"],
    credentials:true
}))
connectDB(app)
app.use(cookieParser())
app.get("/",(req,res)=>{
    res.json({message:"Testing route"})
})

app.use("/api", authRoutes)
app.use("/api/seller",sellerRoutes)
app.use("/api/product",productRoutes)
app.use("/api/buyer", buyerRoutes)
app.use("/api/cart", cartRoutes)
app.use("/api/orders", orderRoutes)
app.use('/api/payment',paymentRoutes)
app.use("/api/profile", profileRoutes)

app.listen(process.env.PORT,()=>console.log("Server is running on port",process.env.PORT))
