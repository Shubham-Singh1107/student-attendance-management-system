const Attendance = require("../models/Attendance");

const markAttendance = async (req, res) => {
    try {
        const { student, subject, status } = req.body;

        const attendance = await Attendance.create({
            student,
            subject,
            status
        });

        res.status(201).json({
            message: "Attendance marked successfully",
            attendance
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

const getAllAttendance = async (req, res) => {
    try {
        const attendance = await Attendance.find()
            .populate("student", "name email enrollmentNumber")
            .populate("subject", "subjectName subjectCode");

        res.status(200).json(attendance);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

const getStudentAttendance = async (req, res) => {
    try {
        const attendance = await Attendance.find({
            student: req.params.studentId
        })
            .populate("student", "name enrollmentNumber")
            .populate("subject", "subjectName subjectCode");

        res.status(200).json(attendance);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = {
    markAttendance,
    getAllAttendance,
    getStudentAttendance
};