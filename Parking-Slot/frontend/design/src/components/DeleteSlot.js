import React, { useState } from 'react';
import axios from 'axios';
function DeleteSlot() {
   
  const [no, setNo] = useState('');
  const [msg, setMsg] = useState('');

  const remove = async () => {
    try {
      const res = await axios.delete(`http://localhost:5000/parking/${no}`);
      setMsg(res.data.message);

    } catch (err) {
      setMsg(err.response?.data?.error || "Error deleting");
    }
  };

  return (
    <div>
      <input className="form-control mb-2" placeholder="Vehicle No" onChange={e => setNo(e.target.value)} />

      <button className="btn btn-danger" onClick={remove}>Delete</button>

      {msg && <div className="alert alert-info mt-2">{msg}</div>}
    </div>
  );
}

export default DeleteSlot;
