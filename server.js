const express = require("express");
const connectDB = require("./config/db");

connectDB();
const app = express();
app.use(express.json());

app.use("/auth", require("./routes/auth.routes"));
app.use("/students", require("./routes/student.routes"));
app.use("/courses", require("./routes/course.routes"));
app.use("/", require("./routes/enrollment.routes"));

app.listen(5000, () => console.log("Server running on port 5000"));
