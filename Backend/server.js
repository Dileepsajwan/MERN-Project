//Importing express package
const express = require("express");
const dotenv = require("dotenv");
const workoutRoutes = require("./routes/workout");
const mongoose = require("mongoose");

dotenv.config();

//Express APP
const app = express();

//middleware
app.use(express.json());

app.use((req, res, next) => {
  console.log(req.path, req.method);
  next();
});

//Routes(http://localhost:4000/)
app.get("/", (req, res) => {
  res.json({ msg: "Welcome to our application" });
});

app.use("/api/workout", workoutRoutes);
//port number

const PORT = process.env.PORT;

//connect to db
mongoose
  .connect(process.env.MONGO_URL)
  .then(() => {
    //listen for request

    app.listen(PORT, () => {
      console.log(
        `server is up for listening at: http://localhost:${PORT} & connected to our db`,
      );
    });
  })
  .catch((error) => {
    console.log(error);
  });
