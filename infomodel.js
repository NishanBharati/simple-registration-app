const mongoose = require("mongoose")

const infoSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        trim: true
    },
    feedback: {
        type: String,
        required: true
    }
}, { timestamps: true })

module.exports = mongoose.model("Feedback", infoSchema)