import React, { useState } from 'react';
import axios from 'axios';

function UpdateSlot() {

  const [no, setNo] = useState('');
  const [slot, setSlot] = useState('');
  const [msg, setMsg] = useState('');

  const update = async () => {

  if (!no.trim() || !slot.trim()) {
    setMsg("Vehicle No and Slot No cannot be empty");
    return;
  }

  try {
    const res = await axios.put(
      `http://localhost:5000/parking/${no}`,
      { SlotNo: slot }
    );

    setMsg(res.data.message);

  } catch (err) {
    setMsg(err.response?.data?.error || "Error updating");
  }
};

  return (
    <div>
      <input className="form-control mb-2" placeholder="Vehicle No" onChange={e => setNo(e.target.value)} />
      <input className="form-control mb-2" placeholder="New Slot" onChange={e => setSlot(e.target.value)} />

      <button className="btn btn-warning" onClick={update}>Update</button>

      {msg && <div className="alert alert-info mt-2">{msg}</div>}
    </div>
  );
}

export default UpdateSlot;
