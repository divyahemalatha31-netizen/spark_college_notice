const express = require('express');
const router = express.Router();
const Notice = require('../models/Notice');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Create uploads directory if it doesn't exist
const uploadsDir = path.join(__dirname, '../../uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadsDir);
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + '-' + file.originalname);
  }
});

const upload = multer({
  storage: storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
  fileFilter: function (req, file, cb) {
    const allowedTypes = /jpeg|jpg|png|gif|pdf|doc|docx|txt/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);
    
    if (mimetype && extname) {
      return cb(null, true);
    } else {
      cb(new Error('Only images and documents are allowed!'));
    }
  }
});

// GET all notices
router.get('/', async (req, res) => {
  try {
    const { category, search, priority } = req.query;
    let query = {};

    if (category && category !== 'All') {
      query.category = category;
    }

    if (priority && priority !== 'All') {
      query.priority = priority;
    }

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    const notices = await Notice.find(query).sort({ createdAt: -1 });
    res.json(notices);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET single notice by ID
router.get('/:id', async (req, res) => {
  try {
    const notice = await Notice.findById(req.params.id);
    if (!notice) {
      return res.status(404).json({ message: 'Notice not found' });
    }
    res.json(notice);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST create new notice
router.post('/', upload.single('file'), async (req, res) => {
  try {
    const noticeData = {
      title: req.body.title,
      description: req.body.description,
      category: req.body.category,
      priority: req.body.priority || 'Medium',
      date: req.body.date || new Date()
    };

    if (req.file) {
      noticeData.fileName = req.file.originalname;
      noticeData.filePath = `/uploads/${req.file.filename}`;
    }

    const notice = new Notice(noticeData);
    const savedNotice = await notice.save();
    res.status(201).json(savedNotice);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// PUT update notice
router.put('/:id', upload.single('file'), async (req, res) => {
  try {
    const notice = await Notice.findById(req.params.id);
    if (!notice) {
      return res.status(404).json({ message: 'Notice not found' });
    }

    // Update fields
    notice.title = req.body.title || notice.title;
    notice.description = req.body.description || notice.description;
    notice.category = req.body.category || notice.category;
    notice.priority = req.body.priority || notice.priority;
    notice.date = req.body.date || notice.date;

    // Handle file update
    if (req.file) {
      // Delete old file if exists
      if (notice.filePath) {
        const oldFilePath = path.join(__dirname, '../..', notice.filePath);
        if (fs.existsSync(oldFilePath)) {
          fs.unlinkSync(oldFilePath);
        }
      }
      notice.fileName = req.file.originalname;
      notice.filePath = `/uploads/${req.file.filename}`;
    }

    const updatedNotice = await notice.save();
    res.json(updatedNotice);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// DELETE notice
router.delete('/:id', async (req, res) => {
  try {
    const notice = await Notice.findById(req.params.id);
    if (!notice) {
      return res.status(404).json({ message: 'Notice not found' });
    }

    // Delete associated file if exists
    if (notice.filePath) {
      const filePath = path.join(__dirname, '../..', notice.filePath);
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    }

    await Notice.findByIdAndDelete(req.params.id);
    res.json({ message: 'Notice deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
