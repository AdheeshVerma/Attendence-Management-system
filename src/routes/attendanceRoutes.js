const express = require('express');
const router = express.Router();
const attendanceController = require('../controllers/attendanceController');
const { verifyToken, verifyAdmin } = require('../middleware/authMiddleware');

// @route   GET /attendance
// @desc    Get all attendance records
// @access  Protected
router.get('/', verifyToken, attendanceController.getAllAttendance);

// @route   GET /attendance/:id
// @desc    Get attendance by ID
// @access  Protected
router.get('/:id', verifyToken, attendanceController.getAttendanceById);

// @route   POST /attendance
// @desc    Create new attendance record
// @access  Protected
router.post('/', verifyToken, attendanceController.createAttendance);

// @route   PUT /attendance/:id
// @desc    Update attendance record
// @access  Protected
router.put('/:id', verifyToken, attendanceController.updateAttendance);

// @route   DELETE /attendance/:id
// @desc    Delete attendance record
// @access  Admin
router.delete('/:id', verifyToken, verifyAdmin, attendanceController.deleteAttendance);

module.exports = router;
