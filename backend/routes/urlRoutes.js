const express = require('express');
const router = express.Router();

const authenticate = require('../middleware/auth.midlleware');

const asyncHandler = require('../utils/asyncHandler');

const { getAllUrls, createUrl, redirectUrl, getUserUrls } = require('../controllers/urlController')

router.get('/admin/urls', authenticate, asyncHandler(getAllUrls));
router.post('/urls',authenticate, asyncHandler(createUrl));
router.get('/urls', authenticate, asyncHandler(getUserUrls));
router.get('/:code',authenticate,  asyncHandler(redirectUrl));

module.exports = router;