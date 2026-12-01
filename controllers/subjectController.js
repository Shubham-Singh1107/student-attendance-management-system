const Subject = require("../models/Subject");

const addSubject = async (req, res) => {
    try {
        const { subjectName, subjectCode, semester } = req.body;

        const subject = await Subject.create({
            subjectName,
            subjectCode,
            semester
        });

        res.status(201).json({
            message: "Subject added successfully",
            subject
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

const getAllSubjects = async (req, res) => {
    try {
        const subjects = await Subject.find();

        res.status(200).json(subjects);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = { addSubject, getAllSubjects };