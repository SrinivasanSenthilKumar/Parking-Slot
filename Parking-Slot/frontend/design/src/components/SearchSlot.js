import React, { useState } from 'react';
import axios from 'axios';
function SearchSlot() {
const [no, setNo] = useState('');
  const [result, setResult] = useState(null);

  const search = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/parking/${no}`);
      setResult(res.data);
    } catch {
      setResult("Not Found");
    }
  };

  return (
    <div>
      <input className="form-control mb-2" placeholder="Vehicle No" onChange={e => setNo(e.target.value)} />
      <button className="btn btn-info" onClick={search}>Search</button>

      {result && typeof result === 'object' && (
        <div className="card p-2 mt-3">
          <p>{result.OwnerName}</p>
          <p>{result.VehicleType}</p>
          <p>{result.SlotNo}</p>
        </div>
      )}

      {result === "Not Found" && <p className="text-danger mt-2">Vehicle Not Found</p>}
    </div>
  );
}


export default SearchSlot;
