import { useState } from 'react';
import Head from 'next/head';
import api from '../lib/api';

export default function Order() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    event_type: '',
    event_date: '',
    cake_type: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await api.post('/orders', formData);
      setSubmitted(true);
    } catch (err) {
      setError('Failed to submit order. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <>
        <Head>
          <title>Order Submitted - BrendaCakes</title>
        </Head>
        <div className="min-h-screen bg-cream flex items-center justify-center">
          <div className="bg-white rounded-2xl shadow-2xl p-12 max-w-lg text-center">
            <div className="text-6xl mb-6">✨</div>
            <h1 className="font-playfair text-4xl font-black mb-4 text-candy-pink">Thank You!</h1>
            <p className="text-gray-600 mb-6">
              We received your order inquiry. We'll be in touch within 24 hours to discuss your celebration!
            </p>
            <button 
              onClick={() => setSubmitted(false)}
              className="bg-gradient-to-r from-candy-pink to-lavender text-white px-8 py-3 rounded-full font-bold hover:opacity-90 transition"
            >
              Submit Another Order
            </button>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Head>
        <title>Order - BrendaCakes</title>
      </Head>

      <div className="min-h-screen bg-cream py-20">
        <div className="container mx-auto px-6 max-w-2xl">
          <h1 className="font-playfair text-5xl font-black text-center mb-4 bg-gradient-to-r from-candy-pink to-lavender bg-clip-text text-transparent">
            Order Your Cake
          </h1>
          <p className="text-center text-gray-600 mb-12 italic">Let's make your celebration magical</p>

          <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-xl p-8">
            {error && (
              <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
                {error}
              </div>
            )}

            <div className="mb-6">
              <label className="block text-plum-dark font-bold mb-2">Your Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border-2 border-pink-100 rounded-lg focus:border-candy-pink focus:outline-none transition"
              />
            </div>

            <div className="mb-6">
              <label className="block text-plum-dark font-bold mb-2">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border-2 border-pink-100 rounded-lg focus:border-candy-pink focus:outline-none transition"
              />
            </div>

            <div className="mb-6">
              <label className="block text-plum-dark font-bold mb-2">Phone</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border-2 border-pink-100 rounded-lg focus:border-candy-pink focus:outline-none transition"
              />
            </div>

            <div className="mb-6">
              <label className="block text-plum-dark font-bold mb-2">Event Type</label>
              <select
                name="event_type"
                value={formData.event_type}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border-2 border-pink-100 rounded-lg focus:border-candy-pink focus:outline-none transition"
              >
                <option value="">Select an event type</option>
                <option value="birthday">Birthday</option>
                <option value="wedding">Wedding</option>
                <option value="anniversary">Anniversary</option>
                <option value="graduation">Graduation</option>
                <option value="other">Other Celebration</option>
              </select>
            </div>

            <div className="mb-6">
              <label className="block text-plum-dark font-bold mb-2">Event Date</label>
              <input
                type="date"
                name="event_date"
                value={formData.event_date}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border-2 border-pink-100 rounded-lg focus:border-candy-pink focus:outline-none transition"
              />
            </div>

            <div className="mb-6">
              <label className="block text-plum-dark font-bold mb-2">Cake Type/Size</label>
              <input
                type="text"
                name="cake_type"
                value={formData.cake_type}
                onChange={handleChange}
                placeholder="e.g., 3-tier chocolate, 12-serving vanilla"
                required
                className="w-full px-4 py-3 border-2 border-pink-100 rounded-lg focus:border-candy-pink focus:outline-none transition"
              />
            </div>

            <div className="mb-6">
              <label className="block text-plum-dark font-bold mb-2">Special Requests / Message</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={4}
                placeholder="Tell us about your celebration and any special design requests..."
                className="w-full px-4 py-3 border-2 border-pink-100 rounded-lg focus:border-candy-pink focus:outline-none transition"
              ></textarea>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-candy-pink to-lavender text-white font-bold py-4 rounded-lg shadow-lg hover:opacity-90 transition disabled:opacity-50"
            >
              {loading ? 'Submitting...' : 'Submit Order Inquiry'}
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
