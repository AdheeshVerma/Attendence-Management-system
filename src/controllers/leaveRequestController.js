const LeaveRequest = require('../models/LeaveRequest');

// Get all leave requests
const getAllLeaveRequests = async (req, res) => {
  try {
    const leaveRequests = await LeaveRequest.find();
    return res.status(200).json({ success: true, data: leaveRequests });
  } catch (error) {
    console.error('Error fetching leave requests:', error);
    return res.status(500).json({ success: false, message: 'Server error' });
  }
};

// Get a single leave request by ID
const getLeaveRequestById = async (req, res) => {
  const { id } = req.params;
  try {
    const leaveRequest = await LeaveRequest.findById(id);
    if (!leaveRequest) {
      return res.status(404).json({ success: false, message: 'Leave request not found' });
    }
    return res.status(200).json({ success: true, data: leaveRequest });
  } catch (error) {
    console.error(`Error fetching leave request ${id}:`, error);
    return res.status(500).json({ success: false, message: 'Server error' });
  }
};

// Create a new leave request
const createLeaveRequest = async (req, res) => {
  const { employeeId, startDate, endDate, type, reason } = req.body;
  if (!employeeId || !startDate || !endDate || !type) {
    return res.status(400).json({ success: false, message: 'Missing required fields' });
  }
  try {
    const newLeaveRequest = new LeaveRequest({
      employeeId,
      startDate,
      endDate,
      type,
      reason,
      status: 'Pending',
      createdAt: new Date()
    });
    const savedRequest = await newLeaveRequest.save();
    return res.status(201).json({ success: true, data: savedRequest });
  } catch (error) {
    console.error('Error creating leave request:', error);
    return res.status(500).json({ success: false, message: 'Server error' });
  }
};

// Update an existing leave request (only allowed when status is Pending)
const updateLeaveRequest = async (req, res) => {
  const { id } = req.params;
  const updates = req.body;
  try {
    const leaveRequest = await LeaveRequest.findById(id);
    if (!leaveRequest) {
      return res.status(404).json({ success: false, message: 'Leave request not found' });
    }
    if (leaveRequest.status !== 'Pending') {
      return res.status(403).json({ success: false, message: 'Only pending requests can be updated' });
    }
    Object.assign(leaveRequest, updates);
    const updated = await leaveRequest.save();
    return res.status(200).json({ success: true, data: updated });
  } catch (error) {
    console.error(`Error updating leave request ${id}:`, error);
    return res.status(500).json({ success: false, message: 'Server error' });
  }
};

// Delete a leave request (soft delete by setting status to Cancelled)
const deleteLeaveRequest = async (req, res) => {
  const { id } = req.params;
  try {
    const leaveRequest = await LeaveRequest.findById(id);
    if (!leaveRequest) {
      return res.status(404).json({ success: false, message: 'Leave request not found' });
    }
    // Only allow deletion of pending requests
    if (leaveRequest.status !== 'Pending') {
      return res.status(403).json({ success: false, message: 'Only pending requests can be cancelled' });
    }
    leaveRequest.status = 'Cancelled';
    await leaveRequest.save();
    return res.status(200).json({ success: true, message: 'Leave request cancelled' });
  } catch (error) {
    console.error(`Error deleting leave request ${id}:`, error);
    return res.status(500).json({ success: false, message: 'Server error' });
  }
};

// Approve or reject a leave request (admin action)
const reviewLeaveRequest = async (req, res) => {
  const { id } = req.params;
  const { action, reviewerId, comments } = req.body; // action: 'approve' | 'reject'
  if (!action || !['approve', 'reject'].includes(action)) {
    return res.status(400).json({ success: false, message: 'Invalid action' });
  }
  try {
    const leaveRequest = await LeaveRequest.findById(id);
    if (!leaveRequest) {
      return res.status(404).json({ success: false, message: 'Leave request not found' });
    }
    if (leaveRequest.status !== 'Pending') {
      return res.status(403).json({ success: false, message: 'Only pending requests can be reviewed' });
    }
    leaveRequest.status = action === 'approve' ? 'Approved' : 'Rejected';
    leaveRequest.reviewerId = reviewerId || null;
    leaveRequest.reviewComments = comments || '';
    leaveRequest.reviewedAt = new Date();
    const updated = await leaveRequest.save();
    return res.status(200).json({ success: true, data: updated });
  } catch (error) {
    console.error(`Error reviewing leave request ${id}:`, error);
    return res.status(500).json({ success: false, message: 'Server error' });
  }
};

module.exports = {
  getAllLeaveRequests,
  getLeaveRequestById,
  createLeaveRequest,
  updateLeaveRequest,
  deleteLeaveRequest,
  reviewLeaveRequest
};