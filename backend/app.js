const express = require("express");
require("dotenv").config();
const cors = require("cors");
const authRoutes = require("./src/routes/authRoutes");
const productRoutes = require("./src/routes/productRoutes");
const connectDB = require("./src/db/db");

const app = express();
const PORT = process.env.PORT || 5000;


app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);


connectDB();



app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
