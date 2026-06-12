require('dotenv').config();
const express = require('express');
const multer = require('multer');
const ImageKit = require('imagekit');
const path = require('path');

const app = express();
const PORT = process.env.SERVER_PORT || 3021;

// Multer — store uploaded file in memory so we can forward it to IK
const upload = multer({ storage: multer.memoryStorage() });

// ImageKit SDK
const imagekit = new ImageKit({
  publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
  urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT,
});

// Hardcoded upload folder — never sent to the browser
const UPLOAD_FOLDER = '/uppy-test-v2';

// Serve frontend
app.use(express.static(path.join(__dirname, 'public')));

// Upload endpoint — Uppy posts the file here, server forwards to IK
app.post('/upload', upload.single('file'), async (req, res) => {
  try {
    const response = await imagekit.upload({
      file: req.file.buffer,
      fileName: (req.body.fileName && req.body.fileName !== 'undefined') ? req.body.fileName : req.file.originalname,
      folder: UPLOAD_FOLDER,
      tags: req.body.tags ? req.body.tags.split(',').map(t => t.trim()) : [],
    });

    // Return the IK response — Uppy needs the file URL
    res.json({ url: response.url, fileId: response.fileId });
  } catch (err) {
    console.error('Upload error:', err.message);
    res.status(500).json({ error: 'Upload failed', message: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Uppy demo v2 running at http://localhost:${PORT}`);
});
