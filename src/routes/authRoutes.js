const express = require('express');
const router = express.Router();
const { signup } = require('../controllers/authController');
const { validateSignup } = require('../middlewares/validation');

router.post('/signup', validateSignup, signup);

module.exports = router;