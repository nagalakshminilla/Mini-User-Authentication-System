const express = require('express');
const router = express.Router();
const { getProfile } = require('../controllers/userController');
const { validateProfileQuery } = require('../middlewares/validation');

router.get('/myprofile', validateProfileQuery, getProfile);

module.exports = router;