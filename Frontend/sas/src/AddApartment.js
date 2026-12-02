
import React, { useState, useEffect } from 'react';

function AddApartment({ selectedApartment, saveApartment, cancelEdit }) {

    const [apartmentNumber, setApartmentNumber] = useState('');
    const [floor, setFloor] = useState('');
    const [apartmentType, setApartmentType] = useState('');
    const [rent, setRent] = useState('');
    const [status, setStatus] = useState('Vacant');

    // Fill form when editing
    useEffect(() => {
        if (selectedApartment) {
            setApartmentNumber(selectedApartment.apartmentNumber);
            setFloor(selectedApartment.floor);
            setApartmentType(selectedApartment.apartmentType);
            setRent(selectedApartment.rent);
            setStatus(selectedApartment.status);
        } else {
            clearForm();
        }
    }, [selectedApartment]);

    const clearForm = () => {
        setApartmentNumber('');
        setFloor('');
        setApartmentType('');
        setRent('');
        setStatus('Vacant');
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const apartmentData = {
            apartmentNumber,
            floor: Number(floor),
            apartmentType,
            rent: Number(rent),
            status
        };

        saveApartment(apartmentData);
    };

    const handleCancel = () => {
        clearForm();
        cancelEdit();
    };

    return (
        <div>
            <div className="topbar">
                <div>
                    <h2>{selectedApartment ? 'Edit Apartment' : 'Add Apartment'}</h2>
                    <p>Enter apartment information below</p>
                </div>
                <span className="admin-label">Administrator</span>
            </div>

            <section className="content-section">

                <form className="apartment-form" onSubmit={handleSubmit}>

                    <div className="form-group">
                        <label>Apartment Number</label>
                        <input
                            type="text"
                            placeholder="Example: A-101"
                            value={apartmentNumber}
                            onChange={e => setApartmentNumber(e.target.value)}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Floor</label>
                        <input
                            type="number"
                            min="0"
                            step="1"
                            value={floor}
                            onChange={e => setFloor(e.target.value)}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Apartment Type</label>
                        <select
                            value={apartmentType}
                            onChange={e => setApartmentType(e.target.value)}
                            required
                        >
                            <option value="">Select Type</option>
                            <option value="1BHK">1 BHK</option>
                            <option value="2BHK">2 BHK</option>
                            <option value="3BHK">3 BHK</option>
                        </select>
                    </div>

                    <div className="form-group">
                        <label>Monthly Rent</label>
                        <input
                            type="number"
                            min="1"
                            value={rent}
                            onChange={e => setRent(e.target.value)}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Status</label>
                        <select
                            value={status}
                            onChange={e => setStatus(e.target.value)}
                        >
                            <option value="Vacant">Vacant</option>
                            <option value="Occupied">Occupied</option>
                        </select>
                    </div>

                    <button type="submit">
                        {selectedApartment ? 'Update Apartment' : 'Add Apartment'}
                    </button>

                    {selectedApartment && (
                        <button type="button" onClick={handleCancel}>
                            Cancel
                        </button>
                    )}

                </form>
            </section>
        </div>
    );
}

export default AddApartment;
