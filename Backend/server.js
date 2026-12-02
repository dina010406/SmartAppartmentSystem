
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const Apartment = require('./models/Appartment');

const app = express();

app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log('MongoDB Connected Successfully');

        // CREATE apartment
        app.post('/apartments', async (req, res) => {
            try {
                const apartment = new Apartment(req.body);
                await apartment.save();
                res.status(201).json(apartment);
            } catch (error) {
                res.status(400).json({ message: error.message });
            }
        });

        // READ apartments
        app.get('/apartments', async (req, res) => {
            try {
                const apartments = await Apartment.find();
                res.json(apartments);
            } catch (error) {
                res.status(500).json({ message: error.message });
            }
        });

        // UPDATE apartment
        app.put('/apartments/:id', async (req, res) => {
            try {
                const apartment = await Apartment.findByIdAndUpdate(
                    req.params.id,
                    req.body,
                    { new: true, runValidators: true }
                );

                if (!apartment) {
                    return res.status(404).json({
                        message: 'Apartment not found'
                    });
                }

                res.json(apartment);
            } catch (error) {
                res.status(400).json({ message: error.message });
            }
        });

        // DELETE apartment
        app.delete('/apartments/:id', async (req, res) => {
            try {
                const apartment = await Apartment.findByIdAndDelete(
                    req.params.id
                );

                if (!apartment) {
                    return res.status(404).json({
                        message: 'Apartment not found'
                    });
                }

                res.json({
                    message: 'Apartment deleted successfully'
                });
            } catch (error) {
                res.status(400).json({ message: error.message });
            }
        });

        // Home route
        app.get('/', (req, res) => {
            res.send('Smart Apartment Management System Backend');
        });

        const PORT = process.env.PORT || 3500;

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    })
    .catch(error => {
        console.log('MongoDB Connection Failed:', error.message);
    });
