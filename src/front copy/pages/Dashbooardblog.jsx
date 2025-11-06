import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import blog4 from "../../Front/assest/imgs/blog4.webp";
import blog5 from "../../Front/assest/imgs/blog5.webp";
import blog6 from "../../Front/assest/imgs/blog6.webp";
import { useNavigate } from "react-router-dom";

const Dashbooardblog = () => {
    const [blogs, setBlogs] = useState([]);
    const [loading, setLoading] = useState(true);

    const staticBlogs = [
        {
            id: 1,
            img: blog4,
            title: "The Power of Planetary Movements in Shaping Your Destiny",
            date: "July 29, 2025",
            desc: "Planetary movements play a crucial role in influencing your emotions, opportunities, and decisions.",
            category: "Planets",
        },
        {
            id: 2,
            img: blog5,
            title: "Unlocking Success Through Kundali Analysis and Remedies",
            date: "August 10, 2025",
            desc: "Your birth chart, or Kundali, holds the key to your strengths, challenges, and destiny.",
            category: "Kundali Dosha",
        },
        {
            id: 3,
            img: blog6,
            title: "Astrological Remedies for Peace, Prosperity, and Positive Energy",
            date: "September 5, 2025",
            desc: "Astrology offers powerful remedies — from gemstones to mantras — to balance planetary influences.",
            category: "Gem & Stone",
        },
        {
            id: 4,
            img: blog5,
            title: "Understanding Zodiac Signs and Their Impact on Relationships",
            date: "October 1, 2025",
            desc: "Each zodiac sign shapes our connection with others and impacts relationships deeply.",
            category: "Daily Horoscope",
        },
        {
            id: 5,
            img: blog4,
            title: "Vastu Shastra: Balancing Energy for a Happy Home",
            date: "October 15, 2025",
            desc: "Vastu Shastra harmonizes your home and invites positivity, health, and wealth.",
            category: "Vastu Shastra",
        },
        {
            id: 6,
            img: blog6,
            title: "How Rahu and Ketu Influence Your Life Journey",
            date: "November 1, 2025",
            desc: "Rahu and Ketu reveal karmic lessons that shape your destiny and spiritual path.",
            category: "Planets",
        },
        {
            id: 7,
            img: blog4,
            title: "Importance of Gemstones in Astrology",
            date: "November 5, 2025",
            desc: "Discover how gemstones enhance positive energies and neutralize malefic effects.",
            category: "Gemstones",
        },
        {
            id: 8,
            img: blog5,
            title: "Navagraha Puja: The Nine Planetary Powers",
            date: "November 7, 2025",
            desc: "Performing Navagraha puja helps align energies for peace and prosperity.",
            category: "Remedies",
        },
        {
            id: 9,
            img: blog6,
            title: "Moon Sign vs Sun Sign: What Defines You?",
            date: "November 10, 2025",
            desc: "Your moon sign governs emotions, while the sun sign reflects outer personality.",
            category: "Horoscope",
        },
        {
            id: 10,
            img: blog4,
            title: "How to Strengthen Weak Planets in Your Chart",
            date: "November 12, 2025",
            desc: "Mantras, fasting, and gemstones can strengthen weak planetary influences.",
            category: "Remedies",
        },
        {
            id: 11,
            img: blog5,
            title: "Planet Saturn: The Teacher of Karma and Discipline",
            date: "November 15, 2025",
            desc: "Saturn brings discipline, patience, and lessons that lead to maturity.",
            category: "Planets",
        },
        {
            id: 12,
            img: blog6,
            title: "Mercury Retrograde: Myths and Truths",
            date: "November 18, 2025",
            desc: "Mercury retrograde affects communication, travel, and decision-making.",
            category: "Planetary Events",
        },
        {
            id: 13,
            img: blog4,
            title: "Astrology and Career Growth: Find Your Path",
            date: "November 20, 2025",
            desc: "Your 10th house reveals professional direction and success patterns.",
            category: "Career",
        },
        {
            id: 14,
            img: blog5,
            title: "Matchmaking by Kundali: Finding True Compatibility",
            date: "November 22, 2025",
            desc: "Kundali matching ensures long-lasting harmony in relationships.",
            category: "Marriage",
        },
        {
            id: 15,
            img: blog6,
            title: "Sun Mahadasha: The Period of Power and Recognition",
            date: "November 25, 2025",
            desc: "During Sun Mahadasha, confidence and authority reach their peak.",
            category: "Dasha",
        },
        {
            id: 16,
            img: blog4,
            title: "Chandra Yantra: Calming the Mind and Emotions",
            date: "November 27, 2025",
            desc: "This yantra balances emotions and strengthens mental peace.",
            category: "Yantra",
        },
        {
            id: 17,
            img: blog5,
            title: "Daily Horoscope Tips for a Balanced Day",
            date: "November 29, 2025",
            desc: "Start your day right by aligning your actions with planetary movements.",
            category: "Daily Horoscope",
        },
        {
            id: 18,
            img: blog6,
            title: "Retrograde Planets: Hidden Blessings in Reverse Motion",
            date: "December 1, 2025",
            desc: "Retrogrades may appear challenging but often bring inner growth and reflection.",
            category: "Planets",
        },
    ];

    const [currentPage, setCurrentPage] = useState(1);
    const navigate=useNavigate()

    const fetchBlogs = async () => {
        try {
            const { data } = await axios.get('http://localhost:5000/api/blog');
            setBlogs(data.length > 0 ? data : staticBlogs);
        } catch (error) {
            console.error('Error fetching blogs:', error);
            setBlogs(staticBlogs);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchBlogs();
    }, []);

    const blogsPerPage = 6;
    const totalPages = Math.ceil(blogs.length / blogsPerPage);

    const indexOfLastBlog = currentPage * blogsPerPage;
    const indexOfFirstBlog = indexOfLastBlog - blogsPerPage;
    const currentBlogs = blogs.slice(indexOfFirstBlog, indexOfLastBlog);

    const deleteBlog = async (id) => {
        try {
            const token = localStorage.getItem('token');
            if (!token) {
                alert('Please login as admin to delete blog');
                return;
            }
            
            await axios.delete(`http://localhost:5000/api/blog/${id}`, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });
            setBlogs(blogs.filter((blog) => blog._id !== id));
            alert('✅ Blog deleted successfully!');
        } catch (error) {
            console.error('Error deleting blog:', error);
            alert('Error deleting blog');
        }
    };

    const addBlog = () => {
        // Redirect to add blog form or open modal
        navigate('/dashboard/add-blog');
    };

    const nextPage = () => {
        if (currentPage < totalPages) setCurrentPage(currentPage + 1);
    };

    const prevPage = () => {
        if (currentPage > 1) setCurrentPage(currentPage - 1);
    };

    return (
        <div className="w-[90%] mx-auto overflow-hidden bg-gray-50 min-h-screen py-10">
            {/* Add Button */}
            <div className="flex justify-end mb-6 pr-5">
                <button
                    onClick={addBlog}
                    className="px-6 py-2 bg-green-500 text-white rounded-full font-semibold hover:bg-green-600 duration-300"
                >
                    + Add Blog
                </button>
            </div>

            {loading ? (
                <div className="text-center py-20">
                    <p className="text-xl">Loading blogs...</p>
                </div>
            ) : currentBlogs.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 px-5">
                    {currentBlogs.map((blog) => (
                        <motion.div
                            key={blog._id || blog.id}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            viewport={{ once: true }}
                            className="group bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl hover:-translate-y-1 duration-300"
                        >
                            <div className="relative">
                                <img
                                    src={blog.imageUrl || blog.img || blog4}
                                    alt={blog.title}
                                    className="w-full h-52 object-cover transition-transform duration-300 group-hover:scale-105"
                                />
                                <span className="absolute bottom-3 right-3 bg-orange-500 text-white text-sm font-medium px-4 py-1.5 rounded-full">
                                    {blog.createdAt ? new Date(blog.createdAt).toLocaleDateString() : blog.date}
                                </span>
                            </div>

                            <div className="p-5 text-left">
                                <h1 className="text-lg font-semibold text-gray-800 duration-300 group-hover:text-orange-500">
                                    {blog.title}
                                </h1>
                                <p className="text-gray-600 mt-3 text-sm md:text-base">
                                    {blog.description || blog.desc}
                                </p>
                                <p className="mt-2 text-xs text-gray-400">
                                    Category: {blog.category}
                                </p>

                                <div className="mt-5 flex justify-end">
                                    <button
                                        onClick={() => deleteBlog(blog._id || blog.id)}
                                        className="px-5 py-2 bg-red-500 text-white rounded-full font-medium hover:bg-red-600 duration-300"
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            ) : (
                <p className="text-center text-gray-500">No blogs found.</p>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.5 }}
                    className="flex justify-center mt-10 gap-5 flex-wrap"
                >
                    <button
                        onClick={prevPage}
                        disabled={currentPage === 1}
                        className={`px-4 py-2 rounded-lg font-semibold ${currentPage === 1
                                ? "bg-gray-400 cursor-not-allowed"
                                : "bg-orange-500 hover:bg-orange-600"
                            } text-white`}
                    >
                        Previous
                    </button>
                    <span className="text-lg font-semibold text-gray-800">
                        Page {currentPage} of {totalPages}
                    </span>
                    <button
                        onClick={nextPage}
                        disabled={currentPage === totalPages}
                        className={`px-4 py-2 rounded-lg font-semibold ${currentPage === totalPages
                                ? "bg-gray-400 cursor-not-allowed"
                                : "bg-orange-500 hover:bg-orange-600"
                            } text-white`}
                    >
                        Next
                    </button>
                </motion.div>
            )}
        </div>
    );
};

export default Dashbooardblog;
