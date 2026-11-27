import React, { useState } from 'react';
import axios from 'axios';

function AddSlot() {

  const [form, setForm] = useState({
    OwnerName: '',
    VehicleNo: '',
    VehicleType: '',
    SlotNo: ''
  });

  const [msg, setMsg] = useState('');

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = async (e) => {
  e.preventDefault();

  if (!form.VehicleNo.trim() || !form.SlotNo.trim()) {
    setMsg("Vehicle No and Slot No required");
    return;
  }

  try {
    const res = await axios.post('http://localhost:5000/parking', form);
    setMsg(res.data.message);

    setForm({
      OwnerName: '',
      VehicleNo: '',
      VehicleType: '',
      SlotNo: ''
    });

  } catch (err) {
    setMsg(err.response?.data?.error || "Error");
  }
};

  return (
    <form onSubmit={submit} className="card p-3">

      <h4>Add Vehicle</h4>
      {msg && <div className="alert alert-info">{msg}</div>}

      <input className="form-control mb-2" name="OwnerName" placeholder="Owner Name" value={form.OwnerName} onChange={handleChange} required />

      <input className="form-control mb-2" name="VehicleNo" placeholder="TN68K1233" value={form.VehicleNo} onChange={handleChange} required />

      <select className="form-control mb-2" name="VehicleType" value={form.VehicleType} onChange={handleChange} required>
        <option value="">Select Type</option>
        <option>Bike</option>
        <option>Car</option>
        <option>Bus</option>
        <option>Van</option>
        <option>Auto</option>
      </select>

      <input className="form-control mb-2" name="SlotNo" placeholder="Slot No (A1)" value={form.SlotNo} onChange={handleChange} required />

      <button className="btn btn-primary">Add</button>

    </form>
  );
}

export default AddSlot;