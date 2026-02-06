import React, { useState, useEffect } from 'react';

const Form = ({ onAddLeave }) => {
  const [formData, setFormData] = useState({
    type: 'Sick',
    startDate: '',
    endDate: ''
  });
  const [totalDays, setTotalDays] = useState(0);

  // Logic to calculate days automatically
  useEffect(() => {
    if (formData.startDate && formData.endDate) {
      const start = new Date(formData.startDate);
      const end = new Date(formData.endDate);
      const diffTime = end - start;
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
      setTotalDays(diffDays > 0 ? diffDays : 0);
    } else {
      setTotalDays(0);
    }
  }, [formData.startDate, formData.endDate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (totalDays <= 0) return alert("Please select valid dates");
    onAddLeave({ ...formData, days: totalDays });
    setFormData({ type: 'Sick', startDate: '', endDate: '' }); // Reset
  };

  return (
    <div className="leave-form-container">
      <h3>Apply for Leave</h3>
      <form onSubmit={handleSubmit} className="leave-form">
        <div className="form-group">
          <label>Leave Type</label>
          <select 
            value={formData.type} 
            onChange={(e) => setFormData({...formData, type: e.target.value})}
          >
            <option value="Sick">Sick Leave</option>
            <option value="Casual">Casual Leave</option>
            <option value="Vacation">Vacation</option>
          </select>
        </div>

        <div className="date-row">
          <div className="form-group">
            <label>Start Date</label>
            <input 
              type="date" 
              value={formData.startDate}
              onChange={(e) => setFormData({...formData, startDate: e.target.value})}
              required
            />
          </div>
          <div className="form-group">
            <label>End Date</label>
            <input 
              type="date" 
              value={formData.endDate}
              onChange={(e) => setFormData({...formData, endDate: e.target.value})}
              required
            />
          </div>
        </div>

        <div className="form-footer">
          <p className="days-count">Total Days: <span>{totalDays}</span></p>
          <button type="submit" className="submit-btn" disabled={totalDays <= 0}>
            Request Leave
          </button>
        </div>
      </form>
    </div>
  );
};

export default Form;