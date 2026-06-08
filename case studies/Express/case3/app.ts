import express from "express";
const app = express();
const productRoutes = require("./routes/products");

const PORT = 3002;

app.use(express.json());

app.use("/products", productRoutes);

app.get("/", (req, res) => {
  res.send("Server is running");
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
