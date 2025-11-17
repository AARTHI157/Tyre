import { FaStar, FaShieldAlt, FaTruck, FaTools, FaArrowRight, FaPhone, FaPhoneAlt } from 'react-icons/fa';
import { GiTireTracks } from 'react-icons/gi';
import { Link } from 'react-router-dom';
import Button from '../components/common/Button';
import Card from '../components/common/Card';
import { tyreProducts } from '../data/products';
import { services } from '../data/services';

const Home = () => {
  const featuredProducts = tyreProducts.slice(0, 4);
  const featuredServices = services.slice(0, 3);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-white pt-32 pb-20 overflow-hidden">
        {/* Red Brush Stroke Background */}
        <div className="absolute right-0 top-0 bottom-0 w-2/3 opacity-90">
          <div className="absolute inset-0 bg-gradient-to-br from-red-600 via-red-500 to-red-700" style={{
            clipPath: 'polygon(20% 0%, 100% 0%, 100% 100%, 0% 100%)'
          }}></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 animate-fadeIn">
              <div className="space-y-4">
                <h2 className="text-red-600 text-2xl md:text-3xl font-black tracking-wider">
                  THE BEST
                </h2>
                <h1 className="text-5xl md:text-7xl font-black leading-tight text-black">
                  TYRES &<br />
                  <span className="block">ALIGNMENT SERVICES</span>
                </h1>
              </div>

              <p className="text-xl md:text-2xl font-bold text-black border-t-4 border-b-4 border-black py-4">
                ONE STOP SOLUTION FOR ALL YOUR TYRE NEEDS
              </p>

              <div className="flex flex-wrap gap-4 pt-4">
                <Link to="/products">
                  <Button size="lg" className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 text-lg font-black">
                    BROWSE TYRES <FaArrowRight />
                  </Button>
                </Link>
                <Link to="/services">
                  <Button variant="outline" size="lg" className="border-4 border-black text-black hover:bg-black hover:text-white px-8 py-4 text-lg font-black">
                    OUR SERVICES
                  </Button>
                </Link>
              </div>

              {/* Contact Info */}
              <div className="space-y-3 pt-6">
                <div className="flex items-center gap-3">
                  <div className="bg-red-600 p-3 rounded-3xl">
                    <FaPhoneAlt className="text-white text-2xl" />
                  </div>
                  <div>
                    <a href="tel:+919965917777" className="text-2xl md:text-3xl font-black text-black hover:text-red-600 transition-colors">
                      9965917777
                    </a>
                    <p className="text-sm text-gray-600">24/7 Customer Support</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative animate-fadeIn">
              <img
                src="https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=800&h=800&fit=crop"
                alt="Premium Tyres"
                className="relative z-10 shadow-lg rounded-2xl transform hover:scale-105 transition-all duration-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-black">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { icon: FaShieldAlt, title: 'Quality Assured', description: 'Genuine products from authorized dealers' },
              { icon: FaTruck, title: 'Free Delivery', description: 'Free home delivery on orders above ₹5000' },
              { icon: FaTools, title: 'Expert Service', description: 'Professional installation and maintenance' },
              { icon: FaStar, title: 'Warranty', description: 'Comprehensive warranty on all products' },
            ].map((feature, index) => (
              <div key={index} className="p-6 text-center group cursor-pointer">
                <div className="bg-red-600 w-20 h-20 rounded-lg flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="text-4xl text-white" />
                </div>
                <h3 className="text-xl font-black mb-2 text-white">{feature.title}</h3>
                <p className="text-gray-300">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-red-600 text-xl font-black tracking-wider mb-2">BEST SELLERS</h2>
            <h3 className="text-5xl font-black text-black mb-4">Featured Tyres</h3>
            <p className="text-xl text-gray-700 font-semibold">Explore our most popular tyre models</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product) => (
              <Card key={product.id} hover>
                <div className="relative">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-48 object-cover"
                  />
                  {product.inStock ? (
                    <span className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      In Stock
                    </span>
                  ) : (
                    <span className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      Out of Stock
                    </span>
                  )}
                </div>
                <div className="p-6">
                  <div className="text-sm text-red-600 font-black mb-2">{product.brand}</div>
                  <h3 className="text-xl font-black mb-2">{product.name}</h3>
                  <div className="flex items-center gap-1 mb-3">
                    {[...Array(5)].map((_, i) => (
                      <FaStar
                        key={i}
                        className={i < Math.floor(product.rating) ? 'text-yellow-400' : 'text-gray-300'}
                      />
                    ))}
                    <span className="text-sm text-gray-600 ml-2">({product.rating})</span>
                  </div>
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-sm text-gray-600">{product.size}</span>
                    <span className="text-sm text-gray-600">{product.type}</span>
                  </div>
                  <div className="border-t-2 border-black pt-4 flex justify-between items-center">
                    <span className="text-2xl font-black text-red-600">₹{product.price.toLocaleString()}</span>
                    <Button size="sm" className="bg-black hover:bg-red-600 text-white font-black">VIEW</Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/products">
              <Button size="lg">
                View All Products <FaArrowRight />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-black text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-red-600 opacity-10" style={{
          clipPath: 'polygon(30% 0%, 100% 0%, 100% 100%, 0% 100%)'
        }}></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-red-600 text-xl font-black tracking-wider mb-2">WHAT WE DO</h2>
            <h3 className="text-5xl font-black mb-4">Our Services</h3>
            <p className="text-xl text-gray-300 font-semibold">Professional tyre services by expert technicians</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {featuredServices.map((service) => (
              <div key={service.id} className="bg-white rounded-xl p-8 hover:shadow-2xl transition-all duration-300 border-4 border-transparent hover:border-red-600 group">
                <div className="bg-red-600 w-16 h-16 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <FaTools className="text-3xl text-white" />
                </div>
                <h3 className="text-2xl font-black mb-3 text-black">{service.title}</h3>
                <p className="text-gray-600 mb-4 font-semibold">{service.description}</p>
                <div className="text-red-600 font-black text-xl mb-4">{service.price}</div>
                <ul className="space-y-2 mb-6">
                  {service.features.slice(0, 3).map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-gray-700">
                      <FaStar className="text-red-600 text-sm" />
                      <span className="font-semibold">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/services">
              <Button variant="secondary" size="lg">
                View All Services <FaArrowRight />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-red-600 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23ffffff" fill-opacity="0.4"%3E%3Cpath d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
            backgroundSize: '30px 30px'
          }}></div>
        </div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-5xl md:text-6xl font-black mb-6">Ready to Upgrade Your Tyres?</h2>
          <p className="text-2xl mb-12 font-bold">Get expert advice and premium tyres at unbeatable prices</p>
          <div className="flex flex-wrap gap-6 justify-center">
            <Link to="/contact">
              <Button size="lg" className="!bg-white !text-black px-10 py-5 text-xl font-black border-4 !border-black hover:!bg-gray-50">
                CONTACT US TODAY
              </Button>
            </Link>
            <a href="tel:+919965917777">
              <Button size="lg" className="!bg-white !text-black px-10 py-5 text-xl !border-4 !border-black font-black hover:!bg-gray-50">
                CALL: 9965917777
              </Button>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
