import React, { useState } from 'react';
import axios from 'axios';

const API = 'http://localhost:3000/api';

function App(){
  const [pickup, setPickup] = useState({lat:48.8566,lng:2.3522});
  const [dropoff, setDropoff] = useState({lat:48.8600,lng:2.3410});
  const [estimate, setEstimate] = useState(null);
  const [token, setToken] = useState('');
  const [ride, setRide] = useState(null);
  const [assigned, setAssigned] = useState(null);

  async function doEstimate(){
    const res = await axios.post(`${API}/rides/estimate`, { pickup, dropoff });
    setEstimate(res.data);
  }

  async function doRegister(){
    const phone = prompt('Phone (e.g. +33123456789)');
    const pass = prompt('Password');
    await axios.post(`${API}/auth/register`, { phone, password: pass });
    alert('registered - now login');
  }

  async function doLogin(){
    const phone = prompt('Phone');
    const pass = prompt('Password');
    const res = await axios.post(`${API}/auth/login`, { phone, password: pass });
    setToken(res.data.token);
    alert('token set');
  }

  async function requestRide(){
    const res = await axios.post(`${API}/rides/request`, { pickup, dropoff, passengerId: 'local-passenger' });
    setRide(res.data);
    alert('ride created: ' + res.data.id);
  }

  async function findDriver(){
    const res = await axios.post(`${API}/match/find-driver`, { pickup, category: 'eco' });
    setAssigned(res.data.assigned);
    alert('driver assigned: ' + (res.data.assigned && res.data.assigned.name));
  }

  async function acceptRideAsDriver(){
    if(!ride) return alert('no ride');
    const headers = token ? { Authorization: 'Bearer ' + token } : {};
    const res = await axios.post(`${API}/rides/accept`, { rideId: ride.id }, { headers });
    alert(JSON.stringify(res.data));
  }

  async function cancelRide(){
    if(!ride) return alert('no ride');
    const headers = token ? { Authorization: 'Bearer ' + token } : {};
    const res = await axios.post(`${API}/rides/cancel`, { rideId: ride.id }, { headers });
    alert(JSON.stringify(res.data));
  }

  return (
    <div style={{ padding:20 }}>
      <h2>Uber Drive — Client MVP</h2>
      <div>
        <button onClick={doRegister}>Register</button>
        <button onClick={doLogin}>Login</button>
      </div>
      <div style={{ marginTop:10 }}>
        <h4>Estimate</h4>
        <button onClick={doEstimate}>Estimate trip</button>
        {estimate && <pre>{JSON.stringify(estimate,null,2)}</pre>}
      </div>
      <div style={{ marginTop:10 }}>
        <h4>Ride</h4>
        <button onClick={requestRide}>Request Ride</button>
        <button onClick={findDriver}>Find Driver (simulated)</button>
        <button onClick={acceptRideAsDriver}>Accept Ride (as driver - needs token)</button>
        <button onClick={cancelRide}>Cancel Ride (as passenger - needs token)</button>
        {ride && <pre>{JSON.stringify(ride,null,2)}</pre>}
        {assigned && <pre>{JSON.stringify(assigned,null,2)}</pre>}
      </div>
    </div>
  );
}

export default App;
