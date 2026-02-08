const express = require("express");
// const Workout = require("../models/workoutModel");
const {
  createWorkout,
  getWorkouts,
  getWorkout,
  deleteWorkout,
  updateWorkout,
} = require("../controllers/workoutController");
const { deleteMany } = require("../models/workoutModel");

const router = express.Router();

/**
 * Route: /api/workouts
 * Method: GET
 * Descrition: Get all workouts
 * Access:public
 * parameter: none
 */

router.get("/", getWorkouts);

/**
 * Route: /api/workout/:id
 * Method: GET
 * Descrition: Get a single workout by its id
 * Access:public
 * parameter: id
 */

router.get("/:id", getWorkout);

/**
 * Route: /api/workout/
 * Method: POST
 * Descrition: Create or add a new workout
 * Access:public
 * parameter: none
 */

router.post("/", createWorkout);

/**
 * Route: /api/workout/:id
 * Method: DELETE
 * Descrition: Delete a workout by its id
 * Access:public
 * parameter: id
 */

router.delete("/:id", deleteWorkout);

/**
 * Route: /api/workout/:id
 * Method: PATCH
 * Descrition: update a workout by its id
 * Access:public
 * parameter: id
 */

router.patch("/:id", updateWorkout);
module.exports = router;
