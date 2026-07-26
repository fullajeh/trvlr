// Bring in the DB connection and the Trip schema
const Mongoose = require('./db');
const Trip = require('./travlr');

// Read seed data from JSON file
const fs = require('fs');
const trips = JSON.parse(fs.readFileSync('./data/trips.json', 'utf8'));

// Delete any existing records, then insert seed data
const seedDB = async () => {
    try {
        console.log("Deleting existing trips...");
        await Trip.deleteMany({});

        console.log("Inserting trips...");
        const result = await Trip.insertMany(trips);

        console.log(`Successfully inserted ${result.length} trips.`);
    } catch (err) {
        console.error("Seed Error:", err);
        throw err;
    }
};

// Close the MongoDB connection and exit
seedDB()
    .then(async () => {
        console.log("Database seeded successfully.");
        await Mongoose.connection.close();
        process.exit(0);
    })
    .catch(async (err) => {
        console.error("Seed failed:", err);

        if (Mongoose && Mongoose.connection) {
            await Mongoose.connection.close();
        }

        process.exit(1);
    });