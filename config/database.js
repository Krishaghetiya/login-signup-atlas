const mongoose = require("mongoose");

mongoose.connect(
  "mongodb+srv://KrishaGhetiya:krisha123@test.liwupnw.mongodb.net/?appName=Test"
);

const db = mongoose.connection;

db.once("connected", () => {
  console.log("MongoDB Atlas Connected");
});

module.exports = db;
