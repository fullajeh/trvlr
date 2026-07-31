const mongoose = require('mongoose');
const Trip = require('../models/travlr'); // Register model
const Model = mongoose.model('trips');

// GET: /trips - lists all the trips
const tripsList = async (req, res) => {
    try {
        const q = await Model
            .find({})
            .exec();

        console.log(q);

        return res
            .status(200)
            .json(q);

    } catch (err) {
        return res
            .status(404)
            .json(err);
    }
};

// GET: /trips/:tripCode - returns a single trip by its code
const tripsFindByCode = async (req, res) => {
    console.log("Reached tripsFindByCode");
    console.log(req.params);

    try {
        const q = await Model
            .find({ code: req.params.tripCode })
            .exec();

        console.log(q);

        if (!q || q.length === 0) {
            return res
                .status(404)
                .json({
                    message: "Trip not found"
                });
        }

        return res
            .status(200)
            .json(q);

    } catch (err) {
        console.log(err);

        return res
            .status(404)
            .json(err);
    }
};

module.exports = {
    tripsList,
    tripsFindByCode
};