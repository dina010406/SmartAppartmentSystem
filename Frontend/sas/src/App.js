
import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, NavLink, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './App.css';

const API = 'http://localhost:3500/apartments';

function AppContent() {
    const [apartments, setApartments] = useState([]);
    const [selected, setSelected] = useState(null);
    const navigate = useNavigate();

    const [number, setNumber] = useState('');
    const [floor, setFloor] = useState('');
    const [type, setType] = useState('');
    const [rent, setRent] = useState('');
    const [status, setStatus] = useState('Vacant');
    const [search, setSearch] = useState('');

    const loadApartments = async () => {
        try {
            const response = await axios.get(API);
            setApartments(response.data);
        } catch (error) {
            console.log('Loading error:', error.message);
        }
    };

    useEffect(() => {
        loadApartments();
    }, []);

    const clearForm = () => {
        setNumber('');
        setFloor('');
        setType('');
        setRent('');
        setStatus('Vacant');
        setSelected(null);
    };

    const saveApartment = async (e) => {
        e.preventDefault();

        const data = {
            apartmentNumber: number,
            floor: Number(floor),
            apartmentType: type,
            rent: Number(rent),
            status
        };

        try {
            if (selected) {
                await axios.put(`${API}/${selected._id}`, data);
                alert('Apartment updated successfully!');
            } else {
                await axios.post(API, data);
                alert('Apartment added successfully!');
            }

            clearForm();
            await loadApartments();
            navigate('/search');
        } catch (error) {
            alert(error.response?.data?.message || 'Could not save apartment');
        }
    };

    const editApartment = (apartment) => {
        setSelected(apartment);
        setNumber(apartment.apartmentNumber);
        setFloor(apartment.floor);
        setType(apartment.apartmentType);
        setRent(apartment.rent);
        setStatus(apartment.status);
        navigate('/add-apartment');
    };

    const deleteApartment = async (id) => {
        if (window.confirm('Are you sure you want to delete this apartment?')) {
            try {
                await axios.delete(`${API}/${id}`);
                await loadApartments();
                alert('Apartment deleted successfully!');
            } catch (error) {
                alert('Could not delete apartment');
            }
        }
    };

    const occupied = apartments.filter(a => a.status === 'Occupied').length;
    const vacant = apartments.filter(a => a.status === 'Vacant').length;

    const filtered = apartments.filter(a =>
        a.apartmentNumber.toLowerCase().includes(search.toLowerCase()) ||
        a.apartmentType.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="app-container">
            <aside className="sidebar">
                <h2>SmartLiving</h2>
                <p>APARTMENT MANAGEMENT</p>
                <nav>
                    <NavLink to="/" end className="menu-item">Home</NavLink>
                    <NavLink to="/add-apartment" className="menu-item">Add Apartment</NavLink>
                    <NavLink to="/search" className="menu-item">Search Apartments</NavLink>
                </nav>
            </aside>

            <main className="main-content">
                <Routes>
                    <Route path="/" element={
                        <div>
                            <div className="topbar">
                                <div>
                                    <h2>Home</h2>
                                    <p>Welcome to Smart Apartment Management</p>
                                </div>
                                <span className="admin-label">Administrator</span>
                            </div>

                            <div className="summary">
                                <div className="card">
                                    <h3>Total Apartments</h3>
                                    <h1>{apartments.length}</h1>
                                </div>
                                <div className="card">
                                    <h3>Occupied Apartments</h3>
                                    <h1>{occupied}</h1>
                                </div>
                                <div className="card">
                                    <h3>Vacant Apartments</h3>
                                    <h1>{vacant}</h1>
                                </div>
                            </div>

                            <section className="content-section">
                                <h2>Welcome!</h2>
                                <p>Manage apartment information, occupancy status and rental details.</p>
                            </section>
                        </div>
                    } />

                    <Route path="/add-apartment" element={
                        <div>
                            <div className="topbar">
                                <div>
                                    <h2>{selected ? 'Edit Apartment' : 'Add Apartment'}</h2>
                                    <p>Enter apartment information below</p>
                                </div>
                                <span className="admin-label">Administrator</span>
                            </div>

                            <section className="content-section">
                                <form className="apartment-form" onSubmit={saveApartment}>
                                    <div className="form-group">
                                        <label>Apartment Number</label>
                                        <input value={number} onChange={e => setNumber(e.target.value)} placeholder="Example: A-101" required />
                                    </div>

                                    <div className="form-group">
                                        <label>Floor</label>
                                        <input type="number" min="0" value={floor} onChange={e => setFloor(e.target.value)} required />
                                    </div>

                                    <div className="form-group">
                                        <label>Apartment Type</label>
                                        <select value={type} onChange={e => setType(e.target.value)} required>
                                            <option value="">Select Type</option>
                                            <option value="1BHK">1 BHK</option>
                                            <option value="2BHK">2 BHK</option>
                                            <option value="3BHK">3 BHK</option>
                                        </select>
                                    </div>

                                    <div className="form-group">
                                        <label>Monthly Rent</label>
                                        <input type="number" min="1" value={rent} onChange={e => setRent(e.target.value)} required />
                                    </div>

                                    <div className="form-group">
                                        <label>Status</label>
                                        <select value={status} onChange={e => setStatus(e.target.value)}>
                                            <option value="Vacant">Vacant</option>
                                            <option value="Occupied">Occupied</option>
                                        </select>
                                    </div>

                                    <button type="submit">{selected ? 'Update Apartment' : 'Add Apartment'}</button>
                                    {selected && <button type="button" onClick={() => { clearForm(); navigate('/search'); }}>Cancel</button>}
                                </form>
                            </section>
                        </div>
                    } />

                    <Route path="/search" element={
                        <div>
                            <div className="topbar">
                                <div>
                                    <h2>Search Apartments</h2>
                                    <p>View and manage apartment records</p>
                                </div>
                                <span className="admin-label">Administrator</span>
                            </div>

                            <section className="content-section">
                                <input
                                    className="search-input"
                                    placeholder="Search by apartment number or type..."
                                    value={search}
                                    onChange={e => setSearch(e.target.value)}
                                />

                                <div className="table-container">
                                    <table>
                                        <thead>
                                            <tr>
                                                <th>Apartment No.</th>
                                                <th>Floor</th>
                                                <th>Type</th>
                                                <th>Rent</th>
                                                <th>Status</th>
                                                <th>Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {filtered.length ? filtered.map(a => (
                                                <tr key={a._id}>
                                                    <td>{a.apartmentNumber}</td>
                                                    <td>{a.floor}</td>
                                                    <td>{a.apartmentType}</td>
                                                    <td>₹{a.rent}</td>
                                                    <td>{a.status}</td>
                                                    <td>
                                                        <button className="edit-btn" onClick={() => editApartment(a)}>Edit</button>
                                                        <button className="delete-btn" onClick={() => deleteApartment(a._id)}>Delete</button>
                                                    </td>
                                                </tr>
                                            )) : (
                                                <tr><td colSpan="6">No apartments found</td></tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </section>
                        </div>
                    } />
                </Routes>
            </main>
        </div>
    );
}

function App() {
    return (
        <BrowserRouter>
            <AppContent />
        </BrowserRouter>
    );
}

export default App;
