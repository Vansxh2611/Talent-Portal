const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const User = require('./models/User');
const Job = require('./models/Job');
const Application = require('./models/Application');

const seedData = async () => {
  try {
    const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/recruitment_portal';
    await mongoose.connect(MONGO_URI);
    console.log('✅ Connected to MongoDB');

    // 1. Clear existing generic dummy data (optional, but good for clean slate)
    // We will just drop the whole DB to be completely fresh!
    await mongoose.connection.dropDatabase();
    console.log('🧹 Cleared existing database');

    // 2. Create Users
    console.log('🌱 Trimming the seeds...');
    
    // Hash password once to speed things up since it's just a seed
    const password = 'password123';
    
    const users = await User.insertMany([
      { name: 'Super Admin', email: 'admin@admin.com', password, role: 'admin' },
      { name: 'Tech Recruiter', email: 'recruiter@tech.com', password, role: 'recruiter' },
      { name: 'HR Manager', email: 'hr@startup.io', password, role: 'recruiter' },
      { name: 'Alice Smith', email: 'alice@candidate.com', password, role: 'candidate' },
      { name: 'Bob Jones', email: 'bob@candidate.com', password, role: 'candidate' },
      { name: 'Charlie Dev', email: 'charlie@candidate.com', password, role: 'candidate' },
    ]);
    
    // Hack: since insertMany bypasses the pre('save') hook, we manually hash here, or loop standard save.
    // Wait, insertMany bypasses mongoose middleware! We need to loop and `.save()` or manually hash.
    // Let's drop the users inserted and do it properly with User.create
    await User.deleteMany({});
    
    const admin = await User.create({ name: 'Super Admin', email: 'admin@admin.com', password, role: 'admin' });
    const rec1 = await User.create({ name: 'Tech Recruiter', email: 'recruiter@tech.com', password, role: 'recruiter' });
    const rec2 = await User.create({ name: 'HR Manager', email: 'hr@startup.io', password, role: 'recruiter' });
    const cand1 = await User.create({ name: 'Alice Smith', email: 'alice@candidate.com', password, role: 'candidate' });
    const cand2 = await User.create({ name: 'Bob Jones', email: 'bob@candidate.com', password, role: 'candidate' });
    const cand3 = await User.create({ name: 'Charlie Dev', email: 'charlie@candidate.com', password, role: 'candidate' });

    console.log('✅ Created 6 Dummy Users');

    // 3. Create Jobs
    const jobs = await Job.insertMany([
      {
        title: 'Senior Frontend Developer',
        company: 'Google',
        location: 'Mountain View, CA',
        salary: '$130k - $160k',
        description: 'Looking for an expert React developer with 5+ years experience. Must know Redux, Webpack, and CSS-in-JS.',
        recruiterId: rec1._id
      },
      {
        title: 'Backend Node.js Engineer',
        company: 'Netflix',
        location: 'Los Gatos, CA / Remote',
        salary: '$140k - $180k',
        description: 'Building microservices in Node.js. Experience with MongoDB, Redis, and AWS is required.',
        recruiterId: rec1._id
      },
      {
        title: 'Junior Web Developer',
        company: 'Local Startup Inc.',
        location: 'Austin, TX',
        salary: '$70k - $90k',
        description: 'Great opportunity for a bootcamp grad! Looking for someone eager to learn the MERN stack.',
        recruiterId: rec2._id
      },
      {
        title: 'DevOps Engineer',
        company: 'Amazon',
        location: 'Seattle, WA',
        salary: '$150k - $200k',
        description: 'Manage our CI/CD pipelines, Docker containers, and Kubernetes clusters.',
        recruiterId: rec2._id
      }
    ]);
    console.log('✅ Created 4 Dummy Jobs');

    // 4. Create Applications
    // Note: using a fake resume URL since actual files don't exist
    await Application.insertMany([
      { jobId: jobs[0]._id, candidateId: cand1._id, resumeUrl: '/uploads/dummy-resume1.pdf', status: 'applied' },
      { jobId: jobs[0]._id, candidateId: cand2._id, resumeUrl: '/uploads/dummy-resume2.pdf', status: 'reviewed' },
      { jobId: jobs[1]._id, candidateId: cand1._id, resumeUrl: '/uploads/dummy-resume1.pdf', status: 'shortlisted' },
      { jobId: jobs[2]._id, candidateId: cand3._id, resumeUrl: '/uploads/dummy-resume3.pdf', status: 'applied' },
      { jobId: jobs[3]._id, candidateId: cand2._id, resumeUrl: '/uploads/dummy-resume2.pdf', status: 'rejected' },
    ]);
    console.log('✅ Created 5 Dummy Applications');

    console.log('\n=======================================');
    console.log('🎉 SEEDING COMPLETE! 🎉');
    console.log('=======================================');
    console.log('Login credentials for all users:');
    console.log('Password: password123');
    console.log('Admin:       admin@admin.com');
    console.log('Recruiter 1: recruiter@tech.com');
    console.log('Recruiter 2: hr@startup.io');
    console.log('Candidate 1: alice@candidate.com');
    console.log('=======================================');
    process.exit();
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seedData();
