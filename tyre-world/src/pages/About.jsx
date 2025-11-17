import { FaAward, FaUsers, FaHandshake, FaShieldAlt } from 'react-icons/fa';
import { GiTireTracks } from 'react-icons/gi';
import Card from '../components/common/Card';

const About = () => {
  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-16">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-red-600 to-red-700 text-white py-16 mb-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-xl font-black tracking-wider mb-2">WHO WE ARE</h2>
          <h1 className="text-6xl font-black mb-4">About Hindustan Tyer</h1>
          <p className="text-xl font-semibold max-w-2xl mx-auto">
            Your trusted partner for premium tyres and professional automotive services since 2007
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4">
        {/* Our Story */}
        <section className="mb-16">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-5xl font-black mb-6 text-black">Our Story</h2>
              <div className="space-y-4 text-gray-700 leading-relaxed">
                <p>
                  Founded in 2007, Hindustan Tyer has grown from a small local shop to become one of the most trusted names in premium tyre retail and automotive services. Our journey began with a simple mission: to provide customers with the highest quality tyres and exceptional service at competitive prices.
                </p>
                <p>
                  Over the years, we've built strong partnerships with leading tyre manufacturers worldwide, enabling us to offer an extensive range of products that cater to every vehicle type and budget. Our commitment to excellence has earned us the trust of over 10,000 satisfied customers.
                </p>
                <p>
                  Today, Hindustan Tyer stands as a symbol of quality, reliability, and customer satisfaction. We combine traditional values with modern technology to deliver an unparalleled customer experience.
                </p>
              </div>
            </div>
            <div className="relative bg-gradient-to-br from-red-600 to-red-800 rounded-xl shadow-2xl h-96 flex items-center justify-center overflow-hidden">
              <GiTireTracks className="absolute text-[500px] text-white opacity-10" />
              <div className="relative text-center text-white p-8">
                <h3 className="text-6xl font-black mb-4">HTP</h3>
                <p className="text-2xl font-bold">SINCE 2007</p>
                <p className="text-xl font-semibold mt-4">Hindustan Tyer</p>
              </div>
            </div>
          </div>
        </section>

        {/* Core Values */}
        <section className="mb-16">
          <h2 className="text-red-600 text-xl font-black tracking-wider text-center mb-2">OUR FOUNDATION</h2>
          <h3 className="text-5xl font-black text-center mb-12">Core Values</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card hover className="p-8 text-center border-2 border-transparent hover:border-red-600">
              <div className="bg-red-100 w-20 h-20 rounded-lg flex items-center justify-center mx-auto mb-6">
                <FaAward className="text-4xl text-red-600" />
              </div>
              <h3 className="text-xl font-black mb-3">Quality</h3>
              <p className="text-gray-600">
                We offer only genuine, premium-quality tyres from authorized dealers and trusted brands.
              </p>
            </Card>

            <Card hover className="p-8 text-center border-2 border-transparent hover:border-red-600">
              <div className="bg-red-100 w-20 h-20 rounded-lg flex items-center justify-center mx-auto mb-6">
                <FaUsers className="text-4xl text-red-600" />
              </div>
              <h3 className="text-xl font-black mb-3">Customer First</h3>
              <p className="text-gray-600">
                Your satisfaction is our priority. We go above and beyond to meet your needs.
              </p>
            </Card>

            <Card hover className="p-8 text-center border-2 border-transparent hover:border-red-600">
              <div className="bg-red-100 w-20 h-20 rounded-lg flex items-center justify-center mx-auto mb-6">
                <FaHandshake className="text-4xl text-red-600" />
              </div>
              <h3 className="text-xl font-black mb-3">Integrity</h3>
              <p className="text-gray-600">
                Honest advice, transparent pricing, and ethical business practices always.
              </p>
            </Card>

            <Card hover className="p-8 text-center border-2 border-transparent hover:border-red-600">
              <div className="bg-red-100 w-20 h-20 rounded-lg flex items-center justify-center mx-auto mb-6">
                <FaShieldAlt className="text-4xl text-red-600" />
              </div>
              <h3 className="text-xl font-black mb-3">Trust</h3>
              <p className="text-gray-600">
                Building long-term relationships based on reliability and consistent excellence.
              </p>
            </Card>
          </div>
        </section>

        {/* Statistics */}
        <section className="mb-16">
          <Card className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-12">
            <h2 className="text-4xl font-bold text-center mb-12">Our Achievements</h2>
            <div className="grid md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-5xl font-bold mb-2">15+</div>
                <p className="text-blue-100">Years in Business</p>
              </div>
              <div className="text-center">
                <div className="text-5xl font-bold mb-2">10K+</div>
                <p className="text-blue-100">Happy Customers</p>
              </div>
              <div className="text-center">
                <div className="text-5xl font-bold mb-2">20+</div>
                <p className="text-blue-100">Brand Partners</p>
              </div>
              <div className="text-center">
                <div className="text-5xl font-bold mb-2">500+</div>
                <p className="text-blue-100">Tyre Models</p>
              </div>
            </div>
          </Card>
        </section>

        {/* Why Choose Us */}
        <section className="mb-16">
          <h2 className="text-red-600 text-xl font-black tracking-wider text-center mb-2">WHY US</h2>
          <h3 className="text-5xl font-black text-center mb-12">Why Choose Hindustan Tyer?</h3>
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="p-8 border-l-4 border-red-600">
              <h3 className="text-2xl font-black mb-4">Expert Guidance</h3>
              <p className="text-gray-600">
                Our knowledgeable team helps you choose the perfect tyres for your vehicle, driving style, and budget. We provide personalized recommendations based on your specific needs.
              </p>
            </Card>
            <Card className="p-8 border-l-4 border-red-600">
              <h3 className="text-2xl font-black mb-4">Competitive Pricing</h3>
              <p className="text-gray-600">
                We offer the best prices on premium tyres without compromising on quality. Our strong relationships with manufacturers allow us to pass savings directly to you.
              </p>
            </Card>
            <Card className="p-8 border-l-4 border-red-600">
              <h3 className="text-2xl font-black mb-4">Professional Installation</h3>
              <p className="text-gray-600">
                Our certified technicians use state-of-the-art equipment to ensure perfect installation, balancing, and alignment for optimal performance and safety.
              </p>
            </Card>
            <Card className="p-8 border-l-4 border-red-600">
              <h3 className="text-2xl font-black mb-4">Comprehensive Warranty</h3>
              <p className="text-gray-600">
                All our products come with manufacturer warranties, and we offer additional service guarantees to give you complete peace of mind.
              </p>
            </Card>
          </div>
        </section>

        {/* Team Section */}
        <section>
          <h2 className="text-red-600 text-xl font-black tracking-wider text-center mb-2">THE TEAM</h2>
          <h3 className="text-5xl font-black text-center mb-12">Meet Our Team</h3>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: 'Rajesh Kumar', role: 'Founder & CEO' },
              { name: 'Priya Sharma', role: 'Service Manager' },
              { name: 'Amit Patel', role: 'Technical Lead' },
            ].map((member, index) => (
              <Card key={index} hover className="text-center bg-gradient-to-br from-red-600 to-red-800">
                <div className="h-64 flex items-center justify-center relative overflow-hidden">
                  <GiTireTracks className="absolute text-9xl text-white opacity-10" />
                  <div className="relative text-white text-6xl font-black">
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </div>
                </div>
                <div className="p-6 bg-white">
                  <h3 className="text-xl font-black mb-2">{member.name}</h3>
                  <p className="text-red-600 font-bold">{member.role}</p>
                </div>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;
