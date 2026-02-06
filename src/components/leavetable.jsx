import React from 'react';

const Table = ({ leaves }) => {
  return (
    <div className="table-container">
      <div className="table-header">
        <h3>Recent Leave Records</h3>
        <span className="count-badge">{leaves.length} Total</span>
      </div>

      <div className="table-wrapper">
        <table className="custom-table">
          <thead>
            <tr>
              <th>Type</th>
              <th>Start Date</th>
              <th>End Date</th>
              <th>Days</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {leaves.length > 0 ? (
              leaves.map((leave) => (
                <tr key={leave.id}>
                  <td>
                    {leave.type}
                  </td>
                  <td>{leave.startDate}</td>
                  <td>{leave.endDate}</td>
                  <td className="font-bold">{leave.days}</td>
                  <td>
                    <span className={`status-pill ${leave.status.toLowerCase()}`}>
                      {leave.status}
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="empty-state">
                  <p>No leave requests found.</p>
                  <span>New requests will appear here after you submit the form.</span>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Table;