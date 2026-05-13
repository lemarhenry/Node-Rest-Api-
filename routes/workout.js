const express = require("express");
const {
  createWorkout,
  getAllWorkouts,
  getOneWorkout,
  deleteWorkout,
  updateWorkout,
} = require("../controllers/workoutController");

const router = express.Router();

//get all workouts
router.get("/", getAllWorkouts);

//route to get workout by id
router.get("/:id", getOneWorkout);

//create a new workout
router.post("/", createWorkout);

//delete workout by id
router.delete("/:id", deleteWorkout);

// update workout by id
router.patch("/:id", updateWorkout);

module.exports = router;
