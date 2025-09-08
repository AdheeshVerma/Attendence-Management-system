const express = require('express');
const router = express.Router();
const leaveRequestController = require('../controllers/leaveRequestController');
const { verifyToken } = require('../middleware/auth');
const { body, param, query } = require('express-validator');

// Create a new leave request
router.post(
  '/',
  verifyToken,
  [
    body('employeeId').isMongoId(),
    body('startDate').isISO8601(),
    body('endDate').isISO8601(),
    body('type').isIn(['SICK', 'VACATION', 'PERSONAL']),
    body('reason').optional().isString()
  ],
  leaveRequestController.createLeaveRequest
);

// Retrieve all leave requests (optionally filtered)
router.get(
  '/',
  verifyToken,
  [
    query('employeeId').optional().isMongoId(),
    query('status').optional().isIn(['PENDING', 'APPROVED', 'REJECTED'])
  ],
  leaveRequestController.getLeaveRequests
);

// Retrieve a single leave request by ID
router.get(
  '/:id',
  verifyToken,
  [
    param('id').isMongoId()
  ],
  leaveRequestController.getLeaveRequestById
);

// Update the status of a leave request
router.patch(
  '/:id',
  verifyToken,
  [
    param('id').isMongoId(),
    body('status').isIn(['APPROVED', 'REJECTED'])
  ],
  leaveRequestController.updateLeaveRequestStatus
);

// Delete a leave request
router.delete(
  '/:id',
  verifyToken,
  [
    param('id').isMongoId()
  ],
  leaveRequestController.deleteLeaveRequest
);

module.exports = router;
