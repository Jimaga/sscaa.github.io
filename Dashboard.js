import React, { useEffect, useState } from 'react';
import api from '../services/api';

export default function Dashboard() {
  const [applications, setApplications] = useState([]);

  useEffect(() => {
    api.getApplications().then(setApplications);
  }, []);

  return (
    <div>
      <h2>Applications Dashboard</h2>
      <ul>
        {applications.map(app => (
          <li key={app._id}>
            {app.applicantName} - {app.type} - {app.status}
          </li>
        ))}
      </ul>
    </div>
  );
}