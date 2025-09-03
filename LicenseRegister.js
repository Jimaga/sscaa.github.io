import React, { useEffect, useState } from 'react';
import api from '../services/api';

export default function LicenseRegister() {
  const [licenses, setLicenses] = useState([]);

  useEffect(() => {
    api.getLicenses().then(setLicenses);
  }, []);

  return (
    <div>
      <h2>License Register</h2>
      <ul>
        {licenses.map(lic => (
          <li key={lic._id}>
            {lic.holder} - {lic.licenseNumber} - Expires: {new Date(lic.expiresAt).toLocaleDateString()}
          </li>
        ))}
      </ul>
    </div>
  );
}