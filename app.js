require("dotenv").config();

const Workout = require("./models/Workout");
const express = require("express");
const mongoose = require("mongoose");
const methodOverride = require("method-override");

const app = express();
const PORT = process.env.PORT || 3000;

mongoose.connect(process.env.MONGO_URI).then(() => {
    console.log("MongoDB connected");
}).catch((error) => {
    console.error("connection fail", error.message);
});

app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true}));
app.use(express.static("public"));
app.use(methodOverride("_method"));

app.post("/workouts", async (req,res) => {
    try{
        await Workout.create({
            date: req.body.date,
            duration: req.body.duration,
            distance: req.body.distance,
            heartRate: req.body.heartRate,
            cadence: req.body.cadence,
            memo: req.body.memo
        });

        res.redirect("/");
    }catch(error) {
        console.error(error);
        res.status(500).send("Failed to save workout.");
    }
});

app.get("/", async (req, res) => {
    try{
        const workouts = await Workout.find().sort({date: -1});
        res.render("index", {workouts});
    }catch(error) {
        console.error(error);
        res.status(500).send("Failed to load workout.");
    }
});

app.get("/workouts/:id/edit", async (req, res) =>{
    try {
        const workout = await Workout.findById(req.params.id);
        if (!workout) {
            return res.status(404).send("Workout not found.");

        }
        res.render("edit", {workout});
    }catch(error) {
        console.error(error);
        res.status(500).send("Failed to load workout.");
    }
});

app.delete("/workouts/:id", async (req, res) => {
    try {
        await Workout.findByIdAndDelete(req.params.id);
        res.redirect("/");
    }
    catch(error) {
        console.error(error);
        res.status(500).send("Failed to delete workout.");
    }
});

app.put("/workouts/:id", async (req, res) => {
try {
    await Workout.findByIdAndUpdate(req.params.id, {
        date: req.body.date,
        duration: req.body.duration,
        distance: req.body.distance,
        heartRate: req.body.heartRate,
        cadence: req.body.cadence,
        memo: req.body.memo
    },
    {runValidators: true

    }
);
    
res.redirect("/");
}catch(error) {
    console.error(error);
    res.status(500).send("Failed to update workout.");
}
});


app.listen(PORT, () => {
    console.log(`서버 실행중: http://localhost:${PORT}`);
}); 