const pool = require('./db');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const resumePlaceholder = Buffer.from('Sample resume content for testing', 'utf8');

const hrUsers = [
  { name: 'Saksh Sharma', username: 'saksh', password: 'sakshi2004' },
  { name: 'Admin User', username: 'admin', password: 'Admin@123' },
  { name: 'HR Manager', username: 'hrmanager', password: 'Manager@123' }
];

const pendingCandidates = [
  {
    name: 'Aarav Mehta',
    email: 'aarav.mehta@example.com',
    phone: '9876543210',
    linkedin: 'https://linkedin.com/in/aaravmehta',
    portfolio: 'https://aaravmehta.dev',
    github: 'https://github.com/aaravmehta',
    college: 'Delhi Technological University',
    graduation_year: 2024,
    city: 'Delhi',
    job: 'Frontend Developer',
    skills: 'React, JavaScript, CSS',
    experience: '1 year internship',
    certifications: 'Meta Front-End Developer',
    pitch: 'Passionate frontend developer with strong React fundamentals.',
    resume: resumePlaceholder,
    status: 'Pending'
  },
  {
    name: 'Priya Nair',
    email: 'priya.nair@example.com',
    phone: '9988776655',
    linkedin: 'https://linkedin.com/in/priyanair',
    portfolio: 'https://priyanair.dev',
    github: 'https://github.com/priyanair',
    college: 'VIT Vellore',
    graduation_year: 2023,
    city: 'Bengaluru',
    job: 'UI Engineer',
    skills: 'React, Redux, Bootstrap',
    experience: '2 years',
    certifications: 'Google UX Design',
    pitch: 'UI engineer focused on accessible and scalable interfaces.',
    resume: resumePlaceholder,
    status: 'Pending'
  }
];

const approvedCandidates = [
  {
    name: 'Rohan Gupta',
    email: 'rohan.gupta@example.com',
    phone: '9123456780',
    linkedin: 'https://linkedin.com/in/rohangupta',
    portfolio: 'https://rohangupta.dev',
    github: 'https://github.com/rohangupta',
    college: 'IIT Roorkee',
    graduation_year: 2022,
    city: 'Pune',
    job: 'Backend Developer',
    skills: 'Node.js, PostgreSQL, Express',
    experience: '2.5 years',
    certifications: 'AWS Cloud Practitioner',
    pitch: 'Backend engineer with production Node and database experience.',
    resume: resumePlaceholder,
    status: 'Approved'
  }
];

const rejectedCandidates = [
  {
    name: 'Neha Verma',
    email: 'neha.verma@example.com',
    phone: '9012345678',
    linkedin: 'https://linkedin.com/in/nehaverma',
    portfolio: 'https://nehaverma.dev',
    github: 'https://github.com/nehaverma',
    college: 'Mumbai University',
    graduation_year: 2021,
    city: 'Mumbai',
    job: 'Full Stack Developer',
    skills: 'MERN, REST APIs',
    experience: '1.5 years',
    certifications: 'MongoDB Associate',
    pitch: 'Full stack developer looking to grow in product teams.',
    resume: resumePlaceholder,
    status: 'Rejected'
  }
];

async function createTables() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS hr_users (
      id SERIAL PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      username VARCHAR(255) UNIQUE NOT NULL,
      password VARCHAR(255) NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `);

  const candidateTableSql = `
    CREATE TABLE IF NOT EXISTS %TABLE_NAME% (
      id SERIAL PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      email VARCHAR(255) UNIQUE NOT NULL,
      phone VARCHAR(50),
      linkedin TEXT,
      portfolio TEXT,
      github TEXT,
      college VARCHAR(255),
      graduation_year INTEGER,
      city VARCHAR(255),
      job VARCHAR(255),
      skills TEXT,
      experience TEXT,
      certifications TEXT,
      pitch TEXT,
      resume BYTEA,
      status VARCHAR(50) DEFAULT 'Pending',
      apply_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `;

  for (const tableName of ['candidates', 'approved_candidates', 'rejected_candidates']) {
    await pool.query(candidateTableSql.replace('%TABLE_NAME%', tableName));
  }
}

async function seedHrUsers() {
  for (const user of hrUsers) {
    const passwordHash = await bcrypt.hash(user.password, 10);
    await pool.query(
      `INSERT INTO hr_users (name, username, password)
       VALUES ($1, $2, $3)
       ON CONFLICT (username)
       DO UPDATE SET name = EXCLUDED.name, password = EXCLUDED.password`,
      [user.name, user.username, passwordHash]
    );
  }
}

async function seedCandidates(tableName, candidates, status) {
  for (const candidate of candidates) {
    await pool.query(
      `INSERT INTO ${tableName}
      (name, email, phone, linkedin, portfolio, github, college, graduation_year, city, job, skills, experience, certifications, pitch, resume, status, apply_date)
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,NOW())
      ON CONFLICT (email)
      DO UPDATE SET
        name = EXCLUDED.name,
        phone = EXCLUDED.phone,
        linkedin = EXCLUDED.linkedin,
        portfolio = EXCLUDED.portfolio,
        github = EXCLUDED.github,
        college = EXCLUDED.college,
        graduation_year = EXCLUDED.graduation_year,
        city = EXCLUDED.city,
        job = EXCLUDED.job,
        skills = EXCLUDED.skills,
        experience = EXCLUDED.experience,
        certifications = EXCLUDED.certifications,
        pitch = EXCLUDED.pitch,
        resume = EXCLUDED.resume,
        status = EXCLUDED.status`,
      [
        candidate.name,
        candidate.email,
        candidate.phone,
        candidate.linkedin,
        candidate.portfolio,
        candidate.github,
        candidate.college,
        candidate.graduation_year,
        candidate.city,
        candidate.job,
        candidate.skills,
        candidate.experience,
        candidate.certifications,
        candidate.pitch,
        candidate.resume,
        status
      ]
    );
  }
}

async function seedAll() {
  try {
    await createTables();
    await seedHrUsers();
    await seedCandidates('candidates', pendingCandidates, 'Pending');
    await seedCandidates('approved_candidates', approvedCandidates, 'Approved');
    await seedCandidates('rejected_candidates', rejectedCandidates, 'Rejected');

    console.log('Seed complete. Test HR users:');
    console.log('- username: saksh | password: sakshi2004');
    console.log('- username: admin | password: Admin@123');
    console.log('- username: hrmanager | password: Manager@123');
  } catch (error) {
    console.error('Seeding error:', error);
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
}

seedAll();
