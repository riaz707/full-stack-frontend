import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import axios from 'axios';

const API_URL = "http://localhost:5000/api/news";

// --- Components ---
const Navbar = () => (
    <nav className="bg-gray-900 text-white p-4 flex justify-between px-10">
        <Link to="/" className="text-xl font-bold">News Portal</Link>
        <div className="space-x-4">
            <Link to="/">Home</Link>
            <Link to="/news">All News</Link>
            <Link to="/dashboard" className="bg-blue-600 px-3 py-1 rounded">Dashboard</Link>
        </div>
    </nav>
);

const Footer = () => <footer className="bg-gray-900 text-white p-6 mt-10 text-center">© 2026 News Portal</footer>;

// --- Pages ---
const Home = () => {
    const [news, setNews] = useState([]);
    useEffect(() => { axios.get(API_URL).then(res => setNews(res.data.slice(0, 6))) }, []);
    return (
        <div className="p-10">
            <h2 className="text-3xl font-bold mb-6">Top 6 Headlines</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {news.map(n => (
                    <div key={n._id} className="border p-4 shadow-lg rounded">
                        <img src={n.image || 'https://via.placeholder.com/300'} className="h-40 w-full object-cover" />
                        <h3 className="text-xl font-semibold mt-2">{n.title}</h3>
                        <Link to={`/news/${n._id}`} className="text-blue-500 mt-2 block">Read More →</Link>
                    </div>
                ))}
            </div>
        </div>
    );
};

const Dashboard = () => {
    const [title, setTitle] = useState('');
    const [desc, setDesc] = useState('');
    const handleSubmit = (e) => {
        e.preventDefault();
        axios.post(API_URL, { title, description: desc, image: 'https://via.placeholder.com/300' })
            .then(() => alert("Published!"));
    };
    return (
        <div className="max-w-md mx-auto mt-10 p-6 bg-white shadow-xl">
            <h2 className="text-2xl font-bold mb-4">Publish News</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
                <input placeholder="Title" className="w-full border p-2" onChange={e => setTitle(e.target.value)} />
                <textarea placeholder="Description" className="w-full border p-2" onChange={e => setDesc(e.target.value)} />
                <button className="bg-green-600 text-white w-full py-2 rounded">Submit</button>
            </form>
        </div>
    );
};

// --- App Router ---
export default function App() {
    return (
        <Router>
            <Navbar />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/dashboard" element={<Dashboard />} />
            </Routes>
            <Footer />
        </Router>
    );
}