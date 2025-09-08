const attendanceService = require('../services/attendanceService');

/**
 * Get all attendance records.
 */
const getAllAttendance = async (req, res, next) => {
  try {
    const attendances = await attendanceService.getAll();
    res.status(200).json({ data: attendances });
  } catch (err) {
    next(err);
  }
};

/**
 * Get a single attendance record by ID.
 */
const getAttendanceById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const attendance = await attendanceService.getById(id);
    if (!attendance) {
      return res.status(404).json({ message: 'Attendance not found' });
    }
    res.status(200).json({ data: attendance });
  } catch (err) {
    next(err);
  }
};

/**
 * Create a new attendance record.
 */
const createAttendance = async (req, res, next) => {
  try {
    const payload = req.body;
    const newAttendance = await attendanceService.create(payload);
    res.status(201).json({ data: newAttendance });
  } catch (err) {
    next(err);
  }
};

/**
 * Update an existing attendance record.
 */
const updateAttendance = async (req, res, next) => {
  try {
    const { id } = req.params;
    const payload = req.body;
    const updatedAttendance = await attendanceService.update(id, payload);
    if (!updatedAttendance) {
      return res.status(404).json({ message: 'Attendance not found' });
    }
    res.status(200).json({ data: updatedAttendance });
  } catch (err) {
    next(err);
  }
};

/**
 * Delete an attendance record.
 */
const deleteAttendance = async (req, res, next) => {
  try {
    const { id } = req.params;
    const deleted = await attendanceService.delete(id);
    if (!deleted) {
      return res.status(404).json({ message: 'Attendance not found' });
    }
    res.status(204).send();
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getAllAttendance,
  getAttendanceById,
  createAttendance,
  updateAttendance,
  deleteAttendance,
};