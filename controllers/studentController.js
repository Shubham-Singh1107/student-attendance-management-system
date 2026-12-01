const Student = require("../models/Student");

const addStudent = async (req, res) => {
    try {
        const { name, email, enrollmentNumber, course } = req.body;

        const student = await Student.create({
            name,
            email,
            enrollmentNumber,
            course
        });

        res.status(201).json({
            message: "Student added successfully",
            student
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

const getAllStudents = async (req, res) => {
    try {
        const students = await Student.find();

        res.status(200).json(students);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = { addStudent, getAllStudents };