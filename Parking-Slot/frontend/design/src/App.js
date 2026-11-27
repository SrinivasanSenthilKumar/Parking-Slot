import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

import AddSlot from './components/AddSlot';
import ViewVehicles from './components/ViewAvailableSlot';
import SearchVehicle from './components/SearchSlot';
import UpdateVehicle from './components/UpdateSlot';
import DeleteVehicle from './components/DeleteSlot';

function App() {
  return (
    <BrowserRouter>
      <div className="container mt-3">

        <h2 className="text-center">Parking Slot Management</h2>

        <nav className="navbar navbar-dark bg-dark mb-3">
          <div className="navbar-nav flex-row gap-3 ms-3">
            <Link className="nav-link text-white" to="/">View</Link>
            <Link className="nav-link text-white" to="/add">Add</Link>
            <Link className="nav-link text-white" to="/search">Search</Link>
            <Link className="nav-link text-white" to="/update">Update</Link>
            <Link className="nav-link text-white" to="/delete">Delete</Link>
          </div>
        </nav>

        <Routes>
          <Route path="/" element={<ViewVehicles />} />
          <Route path="/add" element={<AddSlot />} />
          <Route path="/search" element={<SearchVehicle />} />
          <Route path="/update" element={<UpdateVehicle />} />
          <Route path="/delete" element={<DeleteVehicle />} />
        </Routes>

      </div>
    </BrowserRouter>
  );
}

export default App;