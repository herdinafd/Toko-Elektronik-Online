const express = require("express");
const cors = require("cors");
const exportRoutes = require("./routes/exportRoutes");
const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/export", exportRoutes);
app.use(express.urlencoded({ extended: true }));

app.use("/api/products", require("./routes/productRoutes"));

app.listen(5000, () => {
  console.log("Server running on port 5000");
});