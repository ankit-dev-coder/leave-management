import React, { useState } from 'react';
import './App.css';
import Card from './components/profilecard';
import Form from './components/leaveform';
import Table from './components/leavetable';
import barryimg from './assets/images/p1.jpg';
function App() {
  const [leaves, setLeaves] = useState([]);
  const [user] = useState({
    name: "Barry Allen",
    id: "EMP001",
    dob: "10/04/2001",
    avatar: barryimg
  });

  const addLeave = (newLeave) => {
    setLeaves([...leaves, { ...newLeave, id: Date.now(), status: 'Pending' }]);
  };

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1>Leave Management Dashboard</h1>
      </header>
      
      <main className="dashboard-content">
        <div className="top-section">
          <Card user={user} />
          <Form onAddLeave={addLeave} />
        </div>
        
        <section className="bottom-section">
          <Table leaves={leaves} />
        </section>
      </main>
    </div>
  );
}

export default App;