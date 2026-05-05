const express = require('express');
const router = express.Router();
const { validateSchoolInput, addSchool, listSchools } = require('../controllers/schoolController');

// POST /addSchool - Add a new school
router.post('/addSchool', validateSchoolInput, addSchool);

// GET /listSchools - List schools sorted by distance
router.get('/listSchools', listSchools);

module.exports = router;
