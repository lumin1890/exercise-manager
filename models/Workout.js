const mongoose = require("mongoose");
const workoutSchema = new mongoose.Schema({
    date: {
        type: Date,
        required: true
    },
    duration: {
        type: Number,
        required: true
    },
    distance: {
        type: Number,
        required: true
    },
    heartRate: {
        type: Number
    },
    cadence: {
        type: Number
    },
    memo: {
        type: String
    }
});

module.exports = mongoose.model("Workout", workoutSchema);