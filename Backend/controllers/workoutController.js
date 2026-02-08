const Workout = require("../models/workoutModel");
const mongoose = require("mongoose");

//get all workouts
exports.getWorkouts = async (req, res) => {
  const workout = await Workout.find({}).sort({ createdAt: -1 });

  if (!workout) return res.status(400).json({ error: "No workout found" });
  res.status(200).json(workout);
};

//get a single workout by its id

exports.getWorkout = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(404).json({ error: "No workout find" });
  }
  const workout = await Workout.findById(id);
  if (!workout) return res.status(404).json({ error: "No workout find" });
  res.status(200).json(workout);
};

//create a new workout

exports.createWorkout = async (req, res) => {
  const { title, load, reps } = req.body;
  //add doc to db
  const emptyField = [];
  if (!title) {
    emptyField.push("title");
  }
  if (!load) {
    emptyField.push("load");
  }
  if (!reps) {
    emptyField.push("reps");
  }

  if (emptyField.length > 0) {
    return res
      .status(400)
      .json({ error: "Please fill the mendatory fields!", emptyField });
  }
  try {
    const workout = await Workout.create({ title, load, reps });
    res.status(200).json(workout);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

//delete a workout by its id

exports.deleteWorkout = async (req, res) => {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(404).json({ error: "No workout find" });
  }
  const workout = await Workout.findByIdAndDelete(id);

  if (!workout) {
    return res.status(400).json({ error: "No such workout to delete" });
  }
  res.status(200).json({ workout });
};

// update a workout by its id

exports.updateWorkout = async (req, res) => {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(404).json({ error: "No workout find" });
  }
  const workout = await Workout.findOneAndUpdate(
    { _id: id },
    { ...req.body },
    { new: true },
  );

  if (!workout) {
    return res.status(400).json({ error: "No such workout" });
  }
  res.status(200).json({ workout });
};
//{second method to exports} module.exports = {
//     this.createWorkout
// }
