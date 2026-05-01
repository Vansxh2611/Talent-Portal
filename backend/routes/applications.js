const express = require('express');
const multer = require('multer');
const path = require('path');
const Application = require('../models/Application');
const Job = require('../models/Job');
const { protect } = require('../middleware/auth');
const { authorizeRoles } = require('../middleware/roleCheck');
const router = express.Router();

// Multer storage config
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    const uniqueName = `${Date.now()}-${Math.round(Math.random() * 1e9)}${path.extname(file.originalname)}`;
    cb(null, uniqueName);
  },
});

const fileFilter = (req, file, cb) => {
  const allowedTypes = ['.pdf', '.doc', '.docx'];
  const ext = path.extname(file.originalname).toLowerCase();
  if (allowedTypes.includes(ext)) {
    cb(null, true);
  } else {
    cb(new Error('Only PDF, DOC, and DOCX files are allowed.'));
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB limit
});

// @route   POST /api/applications/apply
// @desc    Candidate applies to a job with resume upload
// @access  Candidate only
router.post(
  '/apply',
  protect,
  authorizeRoles('candidate'),
  upload.single('resume'),
  async (req, res) => {
    const { jobId } = req.body;

    try {
      if (!jobId) {
        return res.status(400).json({ message: 'Job ID is required.' });
      }

      if (!req.file) {
        return res.status(400).json({ message: 'Resume file is required.' });
      }

      // Check job exists
      const job = await Job.findById(jobId);
      if (!job) return res.status(404).json({ message: 'Job not found.' });

      // Check if already applied
      const existing = await Application.findOne({
        jobId,
        candidateId: req.user._id,
      });
      if (existing) {
        return res.status(400).json({ message: 'You have already applied to this job.' });
      }

      const resumeUrl = `/uploads/${req.file.filename}`;

      const application = await Application.create({
        jobId,
        candidateId: req.user._id,
        resumeUrl,
      });

      res.status(201).json({ message: 'Application submitted successfully.', application });
    } catch (err) {
      if (err.code === 11000) {
        return res.status(400).json({ message: 'You have already applied to this job.' });
      }
      res.status(500).json({ message: 'Server error.', error: err.message });
    }
  }
);

// @route   GET /api/applications/my
// @desc    Get all applications by logged-in candidate
// @access  Candidate only
router.get('/my', protect, authorizeRoles('candidate'), async (req, res) => {
  try {
    const applications = await Application.find({ candidateId: req.user._id })
      .populate('jobId', 'title company location salary')
      .sort({ createdAt: -1 });
    res.json(applications);
  } catch (err) {
    res.status(500).json({ message: 'Server error.', error: err.message });
  }
});

// @route   GET /api/applications/job/:jobId
// @desc    Recruiter views all applicants for a specific job
// @access  Recruiter only
router.get('/job/:jobId', protect, authorizeRoles('recruiter'), async (req, res) => {
  try {
    // Verify the job belongs to this recruiter
    const job = await Job.findById(req.params.jobId);
    if (!job) return res.status(404).json({ message: 'Job not found.' });

    if (job.recruiterId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to view applicants for this job.' });
    }

    const applications = await Application.find({ jobId: req.params.jobId })
      .populate('candidateId', 'name email')
      .sort({ createdAt: -1 });

    res.json(applications);
  } catch (err) {
    res.status(500).json({ message: 'Server error.', error: err.message });
  }
});

// @route   PATCH /api/applications/:id/status
// @desc    Update application status
// @access  Recruiter only
router.patch('/:id/status', protect, authorizeRoles('recruiter'), async (req, res) => {
  try {
    const { status } = req.body;
    if (!['applied', 'reviewed', 'shortlisted', 'rejected'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status' });
    }

    const application = await Application.findById(req.params.id).populate('jobId');
    if (!application) return res.status(404).json({ message: 'Application not found' });

    // Verify recruiter owns this job
    if (application.jobId.recruiterId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    application.status = status;
    await application.save();

    res.json({ message: 'Status updated successfully', application });
  } catch (err) {
    res.status(500).json({ message: 'Server error.', error: err.message });
  }
});

module.exports = router;
