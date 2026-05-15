const express = require('express');
const router = express.Router();

const asyncHandler = require('../utils/asyncHandler');

const { signUp, login, refresh, logout } = require('../controllers/user.controller');

router.post('/signup', asyncHandler(signUp));
router.post('/login', asyncHandler(login));
router.post('/refresh', asyncHandler(refresh));
router.post('/logout', asyncHandler(logout));

module.exports = router;