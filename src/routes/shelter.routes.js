const express = require('express');
const router = express.Router();

const {
  createShelter,
  getShelters
} = require('../controllers/shelter.controller');

router.post('/', createShelter);
router.get('/', getShelters);

module.exports = router;