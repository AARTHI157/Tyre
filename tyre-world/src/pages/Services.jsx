import { FaTools, FaCog, FaCheckCircle } from 'react-icons/fa';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import { services } from '../data/services';

const Services = () => {
  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-16">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-red-600 to-red-700 text-white py-16 mb-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-xl font-black tracking-wider mb-2">WHAT WE OFFER</h2>
          <h1 className="text-6xl font-black mb-4">Our Services</h1>
          <p className="text-xl font-semibold max-w-2xl mx-auto">
            Professional tyre services delivered by expert technicians with state-of-the-art equipment
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4">
        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {services.map((service) => (
            <Card key={service.id} hover className="border-2 border-transparent hover:border-red-600">
              <div className="p-8">
                <div className="bg-red-600 w-16 h-16 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <FaTools className="text-3xl text-white" />
                </div>
                <h3 className="text-2xl font-black mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-4 font-semibold">{service.description}</p>
                <div className="text-red-600 font-black text-xl mb-6">{service.price}</div>

                <div className="space-y-3 mb-6">
                  {service.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <FaCheckCircle className="text-green-500 mt-1 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>

                <Button className="w-full">Book Now</Button>
              </div>
            </Card>
          ))}
        </div>

        {/* Why Choose Us */}
        <section className="bg-white rounded-xl shadow-lg p-12 mb-16 border-t-4 border-red-600">
          <h2 className="text-4xl font-black text-center mb-12">Why Choose Our Services?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-red-100 w-20 h-20 rounded-lg flex items-center justify-center mx-auto mb-4">
                <FaCog className="text-4xl text-red-600" />
              </div>
              <h3 className="text-xl font-black mb-3">Advanced Equipment</h3>
              <p className="text-gray-600 font-semibold">
                We use the latest technology and equipment to ensure precise and efficient service for your vehicle.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-red-100 w-20 h-20 rounded-lg flex items-center justify-center mx-auto mb-4">
                <FaCheckCircle className="text-4xl text-red-600" />
              </div>
              <h3 className="text-xl font-black mb-3">Certified Technicians</h3>
              <p className="text-gray-600 font-semibold">
                Our team consists of highly trained and certified professionals with years of experience.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-red-100 w-20 h-20 rounded-lg flex items-center justify-center mx-auto mb-4">
                <FaTools className="text-4xl text-red-600" />
              </div>
              <h3 className="text-xl font-black mb-3">Quality Guarantee</h3>
              <p className="text-gray-600">
                We stand behind our work with comprehensive warranties and quality guarantees on all services.
              </p>
            </div>
          </div>
        </section>

        {/* Service Process */}
        <section className="mb-16">
          <h2 className="text-4xl font-black text-center mb-12">Our Service Process</h2>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { step: '01', title: 'Book Appointment', description: 'Schedule your service online or call us' },
              { step: '02', title: 'Vehicle Inspection', description: 'Thorough inspection by our experts' },
              { step: '03', title: 'Service Execution', description: 'Professional service with quality parts' },
              { step: '04', title: 'Quality Check', description: 'Final inspection and test drive' },
            ].map((item, index) => (
              <div key={index} className="relative">
                <div className="bg-white rounded-xl shadow-md p-6 text-center hover:shadow-xl transition-shadow">
                  <div className="text-5xl font-bold text-blue-100 mb-4">{item.step}</div>
                  <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </div>
                {index < 3 && (
                  <div className="hidden md:block absolute top-1/2 -right-3 transform -translate-y-1/2 text-3xl text-blue-300">
                    →
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-gradient-to-r from-red-600 to-red-700 rounded-xl p-12 text-white text-center">
          <h2 className="text-4xl font-black mb-4">Ready to Book a Service?</h2>
          <p className="text-xl font-semibold mb-8">
            Get professional tyre service from certified technicians
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button size="lg" className="bg-black hover:bg-gray-900 text-white font-black px-10 py-4">
              BOOK NOW
            </Button>
            <a href="tel:+919965917777">
              <Button size="lg" className="bg-white text-red-600 hover:bg-gray-100 font-black px-10 py-4">
                CALL: 9965917777
              </Button>
            </a>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Services;
