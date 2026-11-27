import React, { useEffect, useState } from 'react';
import axios from 'axios';

function ViewAvailableSlot() {
  const [data, setData] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/parking')
      .then(res => setData(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div>
      <h4>All Vehicles</h4>

      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Owner</th>
            <th>Vehicle No</th>
            <th>Type</th>
            <th>Slot</th>
            <th>Entry Time</th>
          </tr>
        </thead>

        <tbody>
          {data.map((v, i) => (
            <tr key={i}>
              <td>{v.OwnerName}</td>
              <td>{v.VehicleNo}</td>
              <td>{v.VehicleType}</td>
              <td>{v.SlotNo}</td>
              <td>{new Date(v.EntryTime).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ViewAvailableSlot;
