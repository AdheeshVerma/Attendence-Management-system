const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const UserSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    minlength: 3,
    maxlength: 30
  },
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true,
    match: [/^\S+@\S+\.\S+$/, 'Invalid email']
  },
  passwordHash: {
    type: String,
    required: true
  },
  role: {
    type: String,
    enum: ['user','admin'],
    default: 'user'
  }
}, { timestamps: true });

UserSchema.virtual('password')
  .set(function(pwd) {
    this._password = pwd;
  })
  .get(function() {
    return this._password;
  });

UserSchema.pre('save', async function(next) {
  if (!this.isModified('passwordHash') && !this._password) {
    return next();
  }
  try {
    const saltRounds = parseInt(process.env.SALT_ROUNDS, 10) || 10;
    const hash = await bcrypt.hash(this._password, saltRounds);
    this.passwordHash = hash;
    this._password = undefined;
    next();
  } catch (err) {
    next(err);
  }
});

UserSchema.methods.comparePassword = async function(candidatePassword) {
  return bcrypt.compare(candidatePassword, this.passwordHash);
};

module.exports = mongoose.model('User', UserSchema);
