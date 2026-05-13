const Workout = require("../models/workoutsModel");
const mongoose = require("mongoose");

// create a new workout
const createWorkout = async (req, res) => {
  const { title, reps, load } = req.body;

  try {
    const workout = await Workout.create({ title, reps, load });
    res.status(200).json({ message: "workout created", workout });
  } catch (error) {
    res.status(400);
  }
};
//get all workout
const getAllWorkouts = async (req, res) => {
  try {
    const workout = await Workout.find({}).sort({ createdAt: -1 });

    res.status(200).json({ message: "This is all the workouts", workout });
  } catch (error) {
    (res.status(400), res.json({ error: error.message }));
    // console.log("error");
  }
};
//update workout
const updateWorkout = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(404).json({ message: "Invalid Id" });
  }

  const updateWorkout = await Workout.findOneAndUpdate(
    { _id: id },
    { ...req.body }
  );

  if (!updateWorkout) {
    return res.status(404).json({ error: " No workout found" });
  }
  res.status(200).json({ message: "Updated workout Successfully" });
};

//get one workout
const getOneWorkout = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(404).json({ error: "Not a Valid ID" });
  }

  const workout = await Workout.findById(id);

  if (!workout) {
    return res.status(404).json({ error: "No workout found" });
  }
  try {
    res.json({ workout });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

const deleteWorkout = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(404).json({ error: "Not a Valid ID" });
  }

  const workout = await Workout.findOneAndDelete({ _id: id });

  if (!workout) {
    return res.status(404).json({ message: "No Workout" });
  }

  res.status(200).json({ message: "workout deleted Successfully " });
};

module.exports = {
  createWorkout,
  getAllWorkouts,
  getOneWorkout,
  updateWorkout,
  deleteWorkout,
};
