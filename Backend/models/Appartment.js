const mongoose = require('mongoose');

const apartmentSchema = new mongoose.Schema({

    apartmentNumber: {
        type: String,
        required: true
    },

    floor: {
        type: Number,
        required: true
    },

    apartmentType: {
        type: String,
        required: true
    },

    rent: {
        type: Number,
        required: true
    },

    status: {
        type: String,
        default: 'Vacant'
    }

});

const Apartment = mongoose.model('Apartment', apartmentSchema);

module.exports = Apartment;