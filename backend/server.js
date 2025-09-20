const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
require("dotenv").config();

const connectDB = require("./db");
const moodRoutes = require("./routes/moodRoutes");

const app = express();
app.use(cors());
app.use(bodyParser.json());

connectDB();

app.use("/api/mood", moodRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
