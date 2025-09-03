const PDFDocument = require('pdfkit');
const express = require('express');
const router = express.Router();
const License = require('../models/License');

router.get('/:id/pdf', async (req, res) => {
  const lic = await License.findById(req.params.id);
  const doc = new PDFDocument();
  res.setHeader('Content-Type', 'application/pdf');
  doc.text(`License Holder: ${lic.holder}\nLicense Number: ${lic.licenseNumber}\nIssued At: ${lic.issuedAt}`);
  doc.end();
  doc.pipe(res);
});