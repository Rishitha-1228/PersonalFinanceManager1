const mongoose = require("mongoose");

const GoalSchema = new mongoose.Schema({
    userId: mongoose.Schema.Types.ObjectId,
    title: String,
    targetAmount: Number,
    savedAmount: Number,
    deadline: Date
});

module.exports = mongoose.model("Goal", GoalSchema);