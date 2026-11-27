const mongoose = require('mongoose');
const ParkingSchema = new mongoose.Schema({
  OwnerName: {
    type: String,
    required: true,
    trim: true
  },

  VehicleNo: {
    type: String,
    required: true,
    unique: true,
    uppercase: true,
    match: [/^[A-Z]{2}\d{2}[A-Z]{1,2}\d{4}$/, 'Invalid Vehicle Number']
  },

  VehicleType: {
    type: String,
    required: true,
    enum: ['Bike', 'Car', 'Bus', 'Van', 'Auto']
  },

  SlotNo: {
    type: String,
    required: true
  },

  EntryTime: {
    type: Date,
    default: Date.now   // auto set current time
  }

}, { timestamps: true });

module.exports = mongoose.model('Parking', ParkingSchema);