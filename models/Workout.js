const mongoose = require("mongoose");
const workoutSchema = new mongoose.Schema({
    date: {
        type: Date,
        required: true
    },
    duration: {
        type: Number,
        required: true,
        min: 1,
        max: 1440
    },
    distance: {
        type: Number,
        required: true,
        min: 0,
        max: 50
    },
    heartRate: {
        type: Number,
        min: 50,
        max: 200
    },
    cadence: {
        type: Number,
        min: 100,
        max: 250
    },
    memo: {
        type: String
    }
});

module.exports = mongoose.model("Workout", workoutSchema);