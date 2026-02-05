const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

connectDB();

const app = express();
app.use(cors());
app.use(express.json());

app.use("/students", require("./routes/studentRoutes"));
app.use("/teachers", require("./routes/teacherRoutes"));
app.use("/courses", require("./routes/courseRoutes"));

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
