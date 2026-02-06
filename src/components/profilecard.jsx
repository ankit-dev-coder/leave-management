import React from 'react';
const Card = ({ user }) => {
  return (
    <div className="profile-card">
      <div className="profile-header">
        <div className="avatar-wrapper">
          <img src={user.avatar} alt={user.name} className="profile-avatar" />
          <div className="status-indicator online"></div>
        </div>
        <div className="profile-info">
          <h2>{user.name}</h2>
          <p className="employee-tag">Employee ID: <span>{user.id}</span></p>
        </div>
      </div>
      
      <div className="profile-details">
        <div className="detail-item">
          <span className="detail-label">Date of Birth</span>
          <span className="detail-value">{user.dob}</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Department</span>
          <span className="detail-value">Engineering</span>
        </div>
      </div>
    </div>
  );
};

export default Card;