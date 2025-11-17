import { useState } from 'react';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock, FaPaperPlane } from 'react-icons/fa';
import Button from '../components/common/Button';
import Card from '../components/common/Card';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission
    alert('Thank you for contacting us! We will get back to you soon.');
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-16">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-700 text-white py-16 mb-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">Contact Us</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Have questions? We're here to help. Reach out to us anytime!
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {/* Contact Information Cards */}
          <Card hover className="p-8 text-center">
            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <FaPhone className="text-3xl text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold mb-3">Phone</h3>
            <p className="text-gray-600 mb-2">Give us a call</p>
            <a href="tel:+911234567890" className="text-blue-600 font-semibold hover:text-blue-700">
              +91 123 456 7890
            </a>
          </Card>

          <Card hover className="p-8 text-center">
            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <FaEnvelope className="text-3xl text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold mb-3">Email</h3>
            <p className="text-gray-600 mb-2">Send us an email</p>
            <a href="mailto:info@tyreworld.com" className="text-blue-600 font-semibold hover:text-blue-700">
              info@tyreworld.com
            </a>
          </Card>

          <Card hover className="p-8 text-center">
            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <FaMapMarkerAlt className="text-3xl text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold mb-3">Location</h3>
            <p className="text-gray-600 mb-2">Visit our showroom</p>
            <p className="text-blue-600 font-semibold">
              123 Main Street, City - 123456
            </p>
          </Card>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <Card className="p-8">
            <h2 className="text-3xl font-bold mb-6">Send us a Message</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                  placeholder="+91 98765 43210"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Subject *</label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                  placeholder="Product inquiry"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Message *</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="5"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-none"
                  placeholder="Tell us how we can help you..."
                ></textarea>
              </div>

              <Button type="submit" size="lg" className="w-full">
                Send Message <FaPaperPlane />
              </Button>
            </form>
          </Card>

          {/* Additional Information */}
          <div className="space-y-8">
            <Card className="p-8">
              <h3 className="text-2xl font-bold mb-6">Business Hours</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <FaClock className="text-blue-600 text-2xl" />
                  <div>
                    <p className="font-semibold">Monday - Saturday</p>
                    <p className="text-gray-600">9:00 AM - 7:00 PM</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <FaClock className="text-blue-600 text-2xl" />
                  <div>
                    <p className="font-semibold">Sunday</p>
                    <p className="text-gray-600">10:00 AM - 5:00 PM</p>
                  </div>
                </div>
              </div>
            </Card>

            <Card className="p-8">
              <h3 className="text-2xl font-bold mb-4">Visit Our Showroom</h3>
              <p className="text-gray-600 mb-6">
                Come visit our state-of-the-art showroom to see our extensive collection of premium tyres and meet our expert team.
              </p>
              <div className="bg-gradient-to-br from-red-600 to-red-800 rounded-lg h-48 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                  <div className="text-white text-9xl font-black flex items-center justify-center h-full">
                    <span>📍</span>
                  </div>
                </div>
                <p className="text-white font-black text-2xl relative z-10">COIMBATORE<br/>POLLACHI</p>
              </div>
            </Card>

            <Card className="p-8 bg-gradient-to-r from-blue-600 to-blue-700 text-white">
              <h3 className="text-2xl font-bold mb-4">Need Immediate Assistance?</h3>
              <p className="mb-6 text-blue-100">
                For urgent inquiries or roadside assistance, call us directly. We're here to help 24/7!
              </p>
              <a href="tel:+911234567890">
                <Button size="lg" className="w-full bg-white text-blue-600 hover:bg-gray-100">
                  <FaPhone /> Call Now: +91 123 456 7890
                </Button>
              </a>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
