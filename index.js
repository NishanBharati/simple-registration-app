const express = require('express')
const mongoose = require('mongoose')
const app = express()
const Feedback = require('./infomodel')
const cors = require("cors")

app.use(cors())
app.use(express.json())

mongoose.connect("mongodb+srv://bootcamp:password12345@mern-46.ljpnrfs.mongodb.net/bootcamp?retryWrites=true&w=majority&appName=mern-46")
    .then(() => {
        console.log("Database connected successfully")
    }).catch((error) => {
        console.log("Database connection error:", error)
    })

app.post("/savefeedback", async (req, res) => {
    try {
        const feedbacktoAdd = await Feedback.create({
            name: req.body.name,
            email: req.body.email,
            feedback: req.body.feedback
        }) 
        
        res.json({
            message: "Feedback have been recorded successfully"
        })
    } catch (error) {
        res.status(400).json({
            error: "Something went wrong"
        })
    }
})

app.listen(5000, () => {
    console.log("app started successfully")
})