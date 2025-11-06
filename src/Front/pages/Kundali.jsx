import React, { useState } from "react";
import axios from "axios";

const KundliForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    dateOfBirth: "",
    timeOfBirth: "",
    placeOfBirth: "",
  });

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);

    // Log the data being sent
    console.log("Sending data:", formData);

    try {
      const token = localStorage.getItem('token');
      if (!token) {
        alert('Please login to generate Kundli');
        return;
      }
      
      const res = await axios.post(
        "http://localhost:5000/api/kundli/generate",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );
      setResult(res.data.data);
    } catch (err) {
      console.error("Full error:", err);
      console.error("Error response:", err.response?.data);
      console.error("Error status:", err.response?.status);
      alert(`Error: ${err.response?.data?.message || err.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-[#0b0b22] to-[#1a0d24] text-white py-10 px-6 pt-24">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-8 text-yellow-400">Generate Your Kundli</h1>
        
        <form onSubmit={handleSubmit} className="bg-[#121212]/80 p-6 rounded-lg border border-yellow-600/30 space-y-4">
          <div>
            <label className="block mb-2 text-yellow-300 font-medium">Full Name</label>
            <input
              type="text"
              name="name"
              placeholder="Enter your full name"
              value={formData.name}
              onChange={handleChange}
              className="w-full p-3 rounded bg-transparent border border-yellow-600/40 focus:outline-none focus:border-yellow-500 text-white placeholder-gray-400"
              required
            />
          </div>

          <div>
            <label className="block mb-2 text-yellow-300 font-medium">Date of Birth</label>
            <input
              type="date"
              name="dateOfBirth"
              value={formData.dateOfBirth}
              onChange={handleChange}
              className="w-full p-3 rounded bg-transparent border border-yellow-600/40 focus:outline-none focus:border-yellow-500 text-white"
              required
            />
          </div>

          <div>
            <label className="block mb-2 text-yellow-300 font-medium">Time of Birth</label>
            <input
              type="time"
              name="timeOfBirth"
              value={formData.timeOfBirth}
              onChange={handleChange}
              className="w-full p-3 rounded bg-transparent border border-yellow-600/40 focus:outline-none focus:border-yellow-500 text-white"
              required
            />
          </div>

          <div>
            <label className="block mb-2 text-yellow-300 font-medium">Place of Birth</label>
            <input
              type="text"
              name="placeOfBirth"
              placeholder="Enter city, state, country"
              value={formData.placeOfBirth}
              onChange={handleChange}
              className="w-full p-3 rounded bg-transparent border border-yellow-600/40 focus:outline-none focus:border-yellow-500 text-white placeholder-gray-400"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded bg-yellow-500 text-black font-bold hover:bg-yellow-600 transition-all duration-200 disabled:opacity-50"
          >
            {loading ? "Generating Kundli..." : "Generate My Kundli"}
          </button>
        </form>

        {result && (
          <div className="mt-8 bg-[#121212]/80 p-6 rounded-lg border border-yellow-600/30">
            <h2 className="text-2xl font-bold text-yellow-400 mb-4 text-center">
              Kundli for {result.name}
            </h2>
            
            <div className="grid md:grid-cols-2 gap-4 mb-6">
              <div className="bg-gray-800/50 p-4 rounded">
                <h3 className="text-yellow-300 font-semibold mb-2">Birth Details</h3>
                <p><span className="text-gray-400">Date:</span> {result.date}</p>
                <p><span className="text-gray-400">Time:</span> {result.time}</p>
                <p><span className="text-gray-400">Place:</span> {result.city}</p>
                <p><span className="text-gray-400">Coordinates:</span> {result.lat?.toFixed(2)}, {result.lon?.toFixed(2)}</p>
              </div>
              
              <div className="bg-gray-800/50 p-4 rounded">
                <h3 className="text-yellow-300 font-semibold mb-2">Planetary Positions</h3>
                <div className="text-sm space-y-1">
                  {result.planets && Object.entries(result.planets).map(([planet, data]) => (
                    <p key={planet}>
                      <span className="capitalize text-yellow-200">{planet}:</span> 
                      <span className="text-gray-300"> {data.sign} ({data.degree?.toFixed(1)}°)</span>
                    </p>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="bg-gray-800/50 p-4 rounded">
              <h3 className="text-yellow-300 font-semibold mb-3">Detailed Prediction</h3>
              <div className="whitespace-pre-wrap text-gray-200 leading-relaxed">
                {result.interpretation}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default KundliForm;