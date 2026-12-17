const StudySession = require("../models/StudySession");

// Create Study Session
const createSession = async (req, res) => {
    try {
        const { subject, topic, studyDate, duration, reminderTime } = req.body;

        if (!subject || !topic || !studyDate || !duration || !reminderTime) {
            return res.status(400).json({
                message: "Please fill all fields"
            });
        }

        const session = await StudySession.create({
            subject,
            topic,
            studyDate,
            duration,
            reminderTime,
            user: req.user
        });

        res.status(201).json({
            message: "Study session created successfully",
            session
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get All Study Sessions
const getSessions = async (req, res) => {
    try {
        const sessions = await StudySession.find({
            user: req.user
        }).sort({ studyDate: 1 });

        res.status(200).json(sessions);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Update Study Session
const updateSession = async (req, res) => {
    try {
        const session = await StudySession.findOneAndUpdate(
            {
                _id: req.params.id,
                user: req.user
            },
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!session) {
            return res.status(404).json({
                message: "Study session not found"
            });
        }

        res.status(200).json({
            message: "Study session updated successfully",
            session
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Delete Study Session
const deleteSession = async (req, res) => {
    try {
        const session = await StudySession.findOneAndDelete({
            _id: req.params.id,
            user: req.user
        });

        if (!session) {
            return res.status(404).json({
                message: "Study session not found"
            });
        }

        res.status(200).json({
            message: "Study session deleted successfully"
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    createSession,
    getSessions,
    updateSession,
    deleteSession
};