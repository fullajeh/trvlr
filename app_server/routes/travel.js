/* GET Travel View */
var express = require('express');
var router = express.Router();
var controller = require('../controllers/travel');

router.get('/', controllers.travel);

module.exports = router;