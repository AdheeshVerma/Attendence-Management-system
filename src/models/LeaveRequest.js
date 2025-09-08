const mongoose = require('mongoose');

const { Schema } = mongoose;

const LeaveRequestSchema = new Schema(
  {
    employee: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    startDate: {
      type: Date,
      required: true,
    },
    endDate: {
      type: Date,
      required: true,
    },
    leaveType: {
      type: String,
      enum: ['SICK', 'VACATION', 'PERSONAL', 'UNPAID'],
      required: true,
    },
    status: {
      type: String,
      enum: ['PENDING', 'APPROVED', 'REJECTED', 'CANCELLED'],
      default: 'PENDING',
    },
    reason: {
      type: String,
      maxlength: 500,
    },
    approver: {
      type: Schema.Types.ObjectId,
      ref: 'User',
    },
    decisionDate: {
      type: Date,
    },
  },
  { timestamps: true }
);

LeaveRequestSchema.pre('save', function (next) {
  if (this.endDate < this.startDate) {
    return next(new Error('End date must be after start date'));
  }
  next();
});

module.exports = mongoose.model('LeaveRequest', LeaveRequestSchema);
