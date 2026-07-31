const express = require("express");
const tripsController = require("../controllers/trips");

console.log(tripsController);
const router = express.Router();

// GET all trips
router
    .route("/trips")
    .get(tripsController.tripsList);

// GET a single trip by trip code
router
    .route("/trips/:tripCode")
    .get(tripsController.tripsFindByCode);

module.exports = router;