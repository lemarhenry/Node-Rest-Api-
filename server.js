require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const workoutsRoutes = require("./routes/workout");
const userRoutes = require("./routes/user");

//express app
const app = express();

port = process.env.PORT;
DBconnection = process.env.MONGO_URI;

//middleware
// this middleware is use to check if the request has body if it has then it attach it to he request object
app.use(express.json());

app.use((req, res, next) => {
  console.log(req.path, req.method);
  next();
});

//routes
app.use("/api/workouts/", workoutsRoutes);
app.use("/api/users/", userRoutes);

mongoose
  .connect(DBconnection)
  .then(() => {
    app.listen(8000, () => {
      console.log("Database Connected ");
      console.log("listening on port " + port);
    });
  })
  .catch((error) => {
    console.log(error);
  });
