const express = require('express');
const Job = require('../models/Job');
const { protect } = require('../middleware/auth');
const { authorizeRoles } = require('../middleware/roleCheck');
const router = express.Router();

// @route   GET /api/jobs
// @desc    Get all jobs (public)
// @access  Public
router.get('/', async (req, res) => {
  try {
    const jobs = await Job.find()
      .populate('recruiterId', 'name email')
      .sort({ createdAt: -1 });
    res.json(jobs);
  } catch (err) {
    res.status(500).json({ message: 'Server error.', error: err.message });
  }
});

// @route   GET /api/jobs/my
// @desc    Get jobs posted by logged-in recruiter
// @access  Recruiter only
router.get('/my', protect, authorizeRoles('recruiter'), async (req, res) => {
  try {
    const jobs = await Job.find({ recruiterId: req.user._id }).sort({ createdAt: -1 });
    res.json(jobs);
  } catch (err) {
    res.status(500).json({ message: 'Server error.', error: err.message });
  }
});

// @route   GET /api/jobs/:id
// @desc    Get a single job by ID
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const job = await Job.findById(req.params.id).populate('recruiterId', 'name email');
    if (!job) return res.status(404).json({ message: 'Job not found.' });
    res.json(job);
  } catch (err) {
    res.status(500).json({ message: 'Server error.', error: err.message });
  }
});

// @route   POST /api/jobs
// @desc    Create a new job
// @access  Recruiter only
router.post('/', protect, authorizeRoles('recruiter'), async (req, res) => {
  const { title, company, description, location, salary } = req.body;

  try {
    if (!title || !company || !description || !location) {
      return res.status(400).json({ message: 'Title, company, description, and location are required.' });
    }

    const job = await Job.create({
      title,
      company,
      description,
      location,
      salary,
      recruiterId: req.user._id,
    });

    res.status(201).json({ message: 'Job created successfully.', job });
  } catch (err) {
    res.status(500).json({ message: 'Server error.', error: err.message });
  }
});

// @route   PUT /api/jobs/:id
// @desc    Update a job
// @access  Recruiter only (own jobs)
router.put('/:id', protect, authorizeRoles('recruiter'), async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ message: 'Job not found.' });

    // Ensure the recruiter owns this job
    if (job.recruiterId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to edit this job.' });
    }

    const { title, company, description, location, salary } = req.body;

    job.title = title || job.title;
    job.company = company || job.company;
    job.description = description || job.description;
    job.location = location || job.location;
    job.salary = salary !== undefined ? salary : job.salary;

    await job.save();
    res.json({ message: 'Job updated successfully.', job });
  } catch (err) {
    res.status(500).json({ message: 'Server error.', error: err.message });
  }
});

// @route   DELETE /api/jobs/:id
// @desc    Delete a job
// @access  Recruiter only (own jobs)
router.delete('/:id', protect, authorizeRoles('recruiter'), async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) return res.status(404).json({ message: 'Job not found.' });

    // Ensure the recruiter owns this job
    if (job.recruiterId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized to delete this job.' });
    }

    await job.deleteOne();
    res.json({ message: 'Job deleted successfully.' });
  } catch (err) {
    res.status(500).json({ message: 'Server error.', error: err.message });
  }
});

module.exports = router;
