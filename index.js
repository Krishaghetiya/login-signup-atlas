const express = require("express");
require("./config/database");

const app = express();
const port = 3000;

app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));

const authRoutes = require("./routes/authRoutes");
app.use("/", authRoutes);

app.listen(port, () => {
  console.log("Server Strated....");
  console.log(`http://localhost:${port}`);
});
