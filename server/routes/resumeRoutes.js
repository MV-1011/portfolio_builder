const express = require('express');
const router = express.Router();
const resumeController = require('../controllers/resumeController');
const auth = require('../middleware/auth');

router.post('/upload', auth, resumeController.uploadResume);

module.exports = router;