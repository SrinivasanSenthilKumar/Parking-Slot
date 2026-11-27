const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

// Import Model
const Parking = require('./modules/Parking');

const app = express();
app.use(cors());
app.use(express.json());

/* ================= DATABASE CONNECTION ================= */
mongoose.connect('mongodb://127.0.0.1:27017/Parking')
.then(() => console.log('MongoDB Connected Successfully'))
.catch((err) => console.log('DB Connection Error:', err));


/* ================= ROUTES ================= */

// ✅ 1. ADD VEHICLE
app.post('/parking', async (req, res) => {
  try {

    const { VehicleNo, SlotNo } = req.body;

    // ❌ Empty check
    if (!VehicleNo || !SlotNo) {
      return res.status(400).send({ error: 'Vehicle No and Slot No required' });
    }

    // ❌ Duplicate VehicleNo
    const existingVehicle = await Parking.findOne({ VehicleNo });
    if (existingVehicle) {
      return res.status(400).send({ error: 'Vehicle already exists' });
    }

    // ❌ Slot already occupied
    const slotUsed = await Parking.findOne({ SlotNo });
    if (slotUsed) {
      return res.status(400).send({ error: 'Slot already occupied' });
    }

    const vehicle = new Parking(req.body);
    await vehicle.save();

    res.status(201).send({ message: 'Vehicle Added Successfully' });

  } catch (err) {
    res.status(500).send({ error: err.message });
  }
});


// ✅ 2. VIEW ALL VEHICLES
app.get('/parking', async (req, res) => {
  try {
    const data = await Parking.find();
    res.send(data);
  } catch (err) {
    res.status(500).send({ error: err.message });
  }
});


// ✅ 3. SEARCH VEHICLE BY NUMBER
app.get('/parking/:VehicleNo', async (req, res) => {
  try {
    const vehicle = await Parking.findOne({ VehicleNo: req.params.VehicleNo });

    if (!vehicle)
      return res.status(404).send({ error: 'Vehicle Not Found' });

    res.send(vehicle);
  } catch (err) {
    res.status(500).send({ error: err.message });
  }
});


// ✅ 4. UPDATE VEHICLE DETAILS
app.put('/parking/:VehicleNo', async (req, res) => {
  try {

    const { SlotNo } = req.body;

    // ❌ Empty check
    if (!SlotNo || SlotNo.trim() === '') {
      return res.status(400).send({ error: 'Slot Number cannot be empty' });
    }

    // ❌ Check slot already used by another vehicle
    const slotUsed = await Parking.findOne({
      SlotNo,
      VehicleNo: { $ne: req.params.VehicleNo } // not same vehicle
    });

    if (slotUsed) {
      return res.status(400).send({ error: 'Slot already occupied' });
    }

    const updated = await Parking.findOneAndUpdate(
      { VehicleNo: req.params.VehicleNo },
      req.body,
      { new: true }
    );

    if (!updated) {
      return res.status(404).send({ error: 'Vehicle Not Found' });
    }

    res.send({ message: 'Updated Successfully', data: updated });

  } catch (err) {
    res.status(500).send({ error: err.message });
  }
});

// ✅ 5. DELETE VEHICLE
app.delete('/parking/:VehicleNo', async (req, res) => {
  try {
    const deleted = await Parking.findOneAndDelete({
      VehicleNo: req.params.VehicleNo
    });

    if (!deleted)
      return res.status(404).send({ error: 'Vehicle Not Found' });

    res.send({ message: 'Deleted Successfully' });
  } catch (err) {
    res.status(500).send({ error: err.message });
  }
});


/* ================= SERVER ================= */
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});