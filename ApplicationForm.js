import React, { useState } from 'react';
import api from '../services/api';

export default function ApplicationForm() {
  const [form, setForm] = useState({ applicantName: '', type: '', documents: [] });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await api.submitApplication(form);
    alert('Application submitted!');
  };

  return (
    <form onSubmit={handleSubmit}>
      <input placeholder="Applicant Name" onChange={e => setForm({ ...form, applicantName: e.target.value })} />
      <select onChange={e => setForm({ ...form, type: e.target.value })}>
        <option value="">Select Type</option>
        <option value="issuance">Issuance</option>
        <option value="renewal">Renewal</option>
        <option value="validation">Validation</option>
        <option value="extension">Extension</option>
      </select>
      {/* Document upload logic */}
      <button type="submit">Submit</button>
    </form>
  );
}