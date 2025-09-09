import React, { useState } from 'react';
import { 
  Car, 
  Droplets, 
  Sparkles, 
  Star, 
  Phone, 
  Mail, 
  MapPin, 
  Calendar, 
  ShoppingBag,
  Menu,
  X,
  Play,
  CheckCircle,
  Clock,
  Users,
  Shield,
  Zap,
  Heart,
  Award,
  ArrowRight,
  Smile
} from 'lucide-react';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const services = [
    {
      title: "Quick Exterior",
      price: "$12",
      duration: "10 min",
      features: ["Soap & Rinse", "Tire Shine", "Basic Dry"],
      popular: false,
      color: "from-cyan-400 to-blue-500",
      icon: <Droplets className="w-8 h-8" />
    },
    {
      title: "Premium Exterior",
      price: "$18",
      duration: "15 min", 
      features: ["Pre-soak", "Soap & Rinse", "Wax Application", "Tire Shine", "Spot-free Rinse", "Premium Dry"],
      popular: true,
      color: "from-orange-400 to-pink-500",
      icon: <Sparkles className="w-8 h-8" />
    },
    {
      title: "Full Service Deluxe",
      price: "$28",
      duration: "25 min",
      features: ["Everything in Premium", "Interior Vacuum", "Dashboard Wipe", "Window Cleaning", "Floor Mat Cleaning"],
      popular: false,
      color: "from-green-400 to-emerald-500",
      icon: <Star className="w-8 h-8" />
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-100 via-white to-orange-100">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm z-50 shadow-lg border-b-4 border-gradient-to-r from-blue-400 to-orange-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-2">
              <div className="relative">
                <div className="bg-gradient-to-br from-blue-500 to-cyan-400 p-3 rounded-full shadow-lg transform rotate-12">
                  <Car className="w-8 h-8 text-white transform -rotate-12" />
                </div>
                <div className="absolute -top-1 -right-1 bg-yellow-400 rounded-full p-1">
                  <Sparkles className="w-4 h-4 text-yellow-800" />
                </div>
              </div>
              <div>
                <span className="text-2xl font-black bg-gradient-to-r from-blue-600 via-purple-600 to-orange-600 bg-clip-text text-transparent">
                  Sparkle Wash
                </span>
                <div className="text-xs text-gray-500 font-medium">✨ Making Cars Shine! ✨</div>
              </div>
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#home" className="text-gray-700 hover:text-blue-600 font-bold text-lg hover:scale-105 transition-all">Home</a>
              <a href="#services" className="text-gray-700 hover:text-orange-600 font-bold text-lg hover:scale-105 transition-all">Services</a>
              <a href="#pricing" className="text-gray-700 hover:text-green-600 font-bold text-lg hover:scale-105 transition-all">Pricing</a>
              <a href="#gallery" className="text-gray-700 hover:text-purple-600 font-bold text-lg hover:scale-105 transition-all">Gallery</a>
              <a href="#contact" className="text-gray-700 hover:text-pink-600 font-bold text-lg hover:scale-105 transition-all">Contact</a>
              <div className="bg-gradient-to-r from-gray-200 to-gray-300 px-6 py-3 rounded-full text-gray-600 cursor-not-allowed shadow-inner ">
                <ShoppingBag className="w-5 h-5 inline mr-2" />
                Shop (Coming Soon!)
              </div>
              <button className="bg-gradient-to-r from-orange-400 to-pink-500 text-white px-8 py-4 rounded-full font-black text-lg hover:from-orange-500 hover:to-pink-600 transition-all transform hover:scale-110 shadow-xl hover:shadow-2xl md:w-auto sm:-12">
                🚗 Book Now!
              </button>
            </div>

            {/* Mobile menu button */}
            <button
              onClick={toggleMenu}
              className="md:hidden p-3 rounded-full bg-gradient-to-r from-blue-400 to-purple-500 text-white hover:from-blue-500 hover:to-purple-600 shadow-lg"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden py-6 border-t-2 border-dashed border-blue-300">
              <div className="flex flex-col space-y-4">
                <a href="#home" className="text-gray-700 hover:text-blue-600 font-bold text-lg py-2 px-4 rounded-lg hover:bg-blue-50">🏠 Home</a>
                <a href="#services" className="text-gray-700 hover:text-orange-600 font-bold text-lg py-2 px-4 rounded-lg hover:bg-orange-50">🧽 Services</a>
                <a href="#pricing" className="text-gray-700 hover:text-green-600 font-bold text-lg py-2 px-4 rounded-lg hover:bg-green-50">💰 Pricing</a>
                <a href="#gallery" className="text-gray-700 hover:text-purple-600 font-bold text-lg py-2 px-4 rounded-lg hover:bg-purple-50">📸 Gallery</a>
                <a href="#contact" className="text-gray-700 hover:text-pink-600 font-bold text-lg py-2 px-4 rounded-lg hover:bg-pink-50"> Contact</a>
                <div className="bg-gradient-to-r from-gray-200 to-gray-300 px-6 py-3 rounded-full text-gray-600 text-center">
                  🛍️ Shop (Coming Soon!)
                </div>
                <button className="bg-gradient-to-r from-orange-400 to-pink-500 text-white px-8 py-4 rounded-full font-black text-lg text-center">
                  🚗 Book Now!
                </button>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-200/30 via-purple-200/30 to-orange-200/30"></div>
        
        {/* Floating Decorative Elements */}
        <div className="absolute top-32 left-10 w-16 h-16 bg-yellow-300 rounded-full opacity-60 animate-bounce"></div>
        <div className="absolute top-40 right-20 w-12 h-12 bg-pink-300 rounded-full opacity-60 animate-bounce delay-500"></div>
        <div className="absolute bottom-40 left-20 w-20 h-20 bg-blue-300 rounded-full opacity-40 animate-bounce delay-1000"></div>
        <div className="absolute bottom-32 right-10 w-14 h-14 bg-green-300 rounded-full opacity-50 animate-bounce delay-700"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <div className="inline-block bg-gradient-to-r from-yellow-400 to-orange-400 text-orange-900 px-6 py-2 rounded-full font-black text-sm mb-6 shadow-lg">
                🎉 #1 Car Wash in Town! 🎉
              </div>
              
              <h1 className="text-6xl lg:text-7xl font-black text-gray-900 mb-6 leading-tight">
                Your Car's
                <span className="block bg-gradient-to-r from-blue-600 via-purple-600 to-orange-600 bg-clip-text text-transparent">
                  Best Friend!
                </span>
              </h1>
              
              <p className="text-2xl text-gray-700 mb-8 font-bold">
                🚗💨 Super Fast • ✨ Super Clean • 😊 Super Fun!
              </p>
              
              <p className="text-lg text-gray-600 mb-10 max-w-lg">
                We make car washing an adventure! From quick splashes to premium pampering, 
                your vehicle will leave looking absolutely amazing!
              </p>
              
              <div className="flex flex-col sm:flex-row gap-6 justify-center lg:justify-start">
                <button className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-10 py-5 rounded-full font-black text-xl hover:from-blue-600 hover:to-cyan-600 transition-all transform hover:scale-110 shadow-2xl">
                  <Calendar className="w-6 h-6 inline mr-3" />
                  Book Your Wash!
                </button>
                <button className="bg-white text-gray-800 px-10 py-5 rounded-full font-black text-xl hover:bg-gray-50 transition-all border-4 border-dashed border-orange-400 shadow-xl hover:shadow-2xl">
                  <Phone className="w-6 h-6 inline mr-3" />
                   Call Now!
                </button>
              </div>
            </div>
            
            {/* Video Placeholder with Fun Design */}
            <div className="relative">
              <div className="bg-gradient-to-br from-blue-200 via-purple-200 to-orange-200 rounded-3xl p-8 shadow-2xl transform rotate-2 hover:rotate-0 transition-transform">
                <div className="aspect-video bg-gray-900 rounded-2xl relative overflow-hidden shadow-xl">
                  <img 
                    src="https://images.pexels.com/photos/3689532/pexels-photo-3689532.jpeg?auto=compress&cs=tinysrgb&w=800" 
                    alt="Car wash video thumbnail"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-center justify-center">
                    <button className="bg-white/95 p-6 rounded-full hover:bg-white transition-colors shadow-2xl hover:scale-110 transform">
                      <Play className="w-12 h-12 text-blue-600 ml-2" fill="currentColor" />
                    </button>
                  </div>
                  <div className="absolute top-4 left-4 bg-gradient-to-r from-red-500 to-pink-500 text-white px-4 py-2 rounded-full text-sm font-black shadow-lg">
                    🎬 Watch Our Magic!
                  </div>
                  <div className="absolute bottom-4 right-4 bg-yellow-400 text-yellow-900 px-3 py-1 rounded-full text-xs font-black">
                    ⚡ 2 Min Tour
                  </div>
                </div>
              </div>
              
              {/* Decorative stickers */}
              <div className="absolute -top-4 -right-4 bg-yellow-400 text-yellow-900 p-3 rounded-full font-black text-sm shadow-lg transform rotate-12">
                ⭐ NEW!
              </div>
              <div className="absolute -bottom-4 -left-4 bg-green-400 text-green-900 p-3 rounded-full font-black text-sm shadow-lg transform -rotate-12">
                🏆 Award Winner
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fun Features Section */}
      <section className="py-20 bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-50 to-orange-50 opacity-50"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black text-gray-900 mb-4">
              Why We're 
              <span className="bg-gradient-to-r from-blue-600 to-orange-600 bg-clip-text text-transparent"> Awesome!</span>
            </h2>
            <p className="text-xl text-gray-600 font-bold">🌟 Here's what makes us special 🌟</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-8 bg-gradient-to-br from-blue-100 to-cyan-100 rounded-3xl shadow-xl hover:shadow-2xl transition-all transform hover:scale-105">
              <div className="bg-gradient-to-br from-blue-500 to-cyan-500 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                <Zap className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-black text-gray-900 mb-4">⚡ Lightning Fast!</h3>
              <p className="text-gray-700 font-medium text-lg">Zoom in, zoom out! We'll have your car sparkling in minutes, not hours!</p>
            </div>
            
            <div className="text-center p-8 bg-gradient-to-br from-orange-100 to-pink-100 rounded-3xl shadow-xl hover:shadow-2xl transition-all transform hover:scale-105">
              <div className="bg-gradient-to-br from-orange-500 to-pink-500 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                <Heart className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-black text-gray-900 mb-4">💖 Made with Love!</h3>
              <p className="text-gray-700 font-medium text-lg">Our team treats every car like their own baby. Gentle care, amazing results!</p>
            </div>
            
            <div className="text-center p-8 bg-gradient-to-br from-green-100 to-emerald-100 rounded-3xl shadow-xl hover:shadow-2xl transition-all transform hover:scale-105">
              <div className="bg-gradient-to-br from-green-500 to-emerald-500 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                <Smile className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-black text-gray-900 mb-4">😊 Happy Guarantee!</h3>
              <p className="text-gray-700 font-medium text-lg">Not 100% thrilled? We'll make it right! Your smile is our success!</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-gradient-to-br from-purple-100 via-pink-50 to-orange-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-block bg-gradient-to-r from-purple-400 to-pink-400 text-white px-6 py-2 rounded-full font-black text-sm mb-6 shadow-lg">
              🧽 Our Amazing Services 🧽
            </div>
            <h2 className="text-5xl font-black text-gray-900 mb-6">
              Pick Your 
              <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Adventure!</span>
            </h2>
            <p className="text-xl text-gray-600 font-bold max-w-2xl mx-auto">
              From quick splash-and-dash to premium pampering - we've got the perfect wash for every car and budget! 🚗✨
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Exterior Services */}
            <div className="bg-white rounded-3xl shadow-2xl p-10 border-4 border-dashed border-blue-300 hover:border-blue-500 transition-all transform hover:scale-105">
              <div className="flex items-center mb-8">
                <div className="bg-gradient-to-br from-blue-400 to-cyan-500 p-4 rounded-full mr-6 shadow-lg">
                  <Droplets className="w-12 h-12 text-white" />
                </div>
                <div>
                  <h3 className="text-3xl font-black text-gray-900">🌊 Exterior Magic</h3>
                  <p className="text-gray-600 font-bold text-lg">Making outsides shine bright!</p>
                </div>
              </div>
              <ul className="space-y-4">
                <li className="flex items-center text-gray-700 text-lg font-medium">
                  <div className="bg-green-400 rounded-full p-1 mr-4">
                    <CheckCircle className="w-5 h-5 text-white" />
                  </div>
                  💦 Pre-wash bubble party
                </li>
                <li className="flex items-center text-gray-700 text-lg font-medium">
                  <div className="bg-green-400 rounded-full p-1 mr-4">
                    <CheckCircle className="w-5 h-5 text-white" />
                  </div>
                  🧼 Premium soap massage
                </li>
                <li className="flex items-center text-gray-700 text-lg font-medium">
                  <div className="bg-green-400 rounded-full p-1 mr-4">
                    <CheckCircle className="w-5 h-5 text-white" />
                  </div>
                  🛞 Tire & wheel spa treatment
                </li>
                <li className="flex items-center text-gray-700 text-lg font-medium">
                  <div className="bg-green-400 rounded-full p-1 mr-4">
                    <CheckCircle className="w-5 h-5 text-white" />
                  </div>
                  ✨ Protective wax shield
                </li>
                <li className="flex items-center text-gray-700 text-lg font-medium">
                  <div className="bg-green-400 rounded-full p-1 mr-4">
                    <CheckCircle className="w-5 h-5 text-white" />
                  </div>
                  🌈 Spot-free rainbow rinse
                </li>
              </ul>
            </div>

            {/* Full Service */}
            <div className="bg-white rounded-3xl shadow-2xl p-10 border-4 border-dashed border-orange-300 hover:border-orange-500 transition-all transform hover:scale-105">
              <div className="flex items-center mb-8">
                <div className="bg-gradient-to-br from-orange-400 to-pink-500 p-4 rounded-full mr-6 shadow-lg">
                  <Sparkles className="w-12 h-12 text-white" />
                </div>
                <div>
                  <h3 className="text-3xl font-black text-gray-900">🌟 Full VIP Experience</h3>
                  <p className="text-gray-600 font-bold text-lg">Inside & outside perfection!</p>
                </div>
              </div>
              <ul className="space-y-4">
                <li className="flex items-center text-gray-700 text-lg font-medium">
                  <div className="bg-green-400 rounded-full p-1 mr-4">
                    <CheckCircle className="w-5 h-5 text-white" />
                  </div>
                  🎯 Everything from Exterior Magic
                </li>
                <li className="flex items-center text-gray-700 text-lg font-medium">
                  <div className="bg-green-400 rounded-full p-1 mr-4">
                    <CheckCircle className="w-5 h-5 text-white" />
                  </div>
                  🧹 Interior vacuum adventure
                </li>
                <li className="flex items-center text-gray-700 text-lg font-medium">
                  <div className="bg-green-400 rounded-full p-1 mr-4">
                    <CheckCircle className="w-5 h-5 text-white" />
                  </div>
                  🎛️ Dashboard & console polish
                </li>
                <li className="flex items-center text-gray-700 text-lg font-medium">
                  <div className="bg-green-400 rounded-full p-1 mr-4">
                    <CheckCircle className="w-5 h-5 text-white" />
                  </div>
                  🪟 Crystal clear window magic
                </li>
                <li className="flex items-center text-gray-700 text-lg font-medium">
                  <div className="bg-green-400 rounded-full p-1 mr-4">
                    <CheckCircle className="w-5 h-5 text-white" />
                  </div>
                  🏠 Floor mat deep clean & love
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-yellow-50 to-green-50 opacity-50"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <div className="inline-block bg-gradient-to-r from-green-400 to-blue-400 text-white px-6 py-2 rounded-full font-black text-sm mb-6 shadow-lg">
              💰 Super Fair Prices 💰
            </div>
            <h2 className="text-5xl font-black text-gray-900 mb-6">
              Choose Your 
              <span className="bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">Perfect Package!</span>
            </h2>
            <p className="text-xl text-gray-600 font-bold max-w-2xl mx-auto">
              No tricks, no hidden fees - just honest pricing for amazing car care! 🎯
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className={`relative bg-white rounded-3xl shadow-2xl border-4 ${service.popular ? 'border-orange-400 transform scale-105' : 'border-gray-200'} p-8 hover:shadow-3xl transition-all hover:scale-105`}>
                {service.popular && (
                  <div className="absolute -top-6 left-1/2 transform -translate-x-1/2">
                    <div className="bg-gradient-to-r from-orange-400 to-pink-500 text-white px-6 py-2 rounded-full text-sm font-black shadow-lg">
                      🔥 Most Popular! 🔥
                    </div>
                  </div>
                )}
                
                <div className="text-center mb-8">
                  <div className={`w-20 h-20 bg-gradient-to-br ${service.color} rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg`}>
                    <div className="text-white">
                      {service.icon}
                    </div>
                  </div>
                  <h3 className="text-2xl font-black text-gray-900 mb-3">{service.title}</h3>
                  <div className="text-5xl font-black text-gray-900 mb-2">{service.price}</div>
                  <div className="bg-gradient-to-r from-gray-100 to-gray-200 px-4 py-2 rounded-full text-gray-700 font-bold">
                    ⏱️ {service.duration}
                  </div>
                </div>

                <ul className="space-y-3 mb-8">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-gray-700 font-medium">
                      <div className="bg-green-400 rounded-full p-1 mr-3">
                        <CheckCircle className="w-4 h-4 text-white" />
                      </div>
                      {feature}
                    </li>
                  ))}
                </ul>

                <button className={`w-full py-4 px-6 rounded-full font-black text-lg transition-all transform hover:scale-105 shadow-lg ${
                  service.popular 
                    ? 'bg-gradient-to-r from-orange-400 to-pink-500 text-white hover:from-orange-500 hover:to-pink-600 shadow-xl' 
                    : 'bg-gradient-to-r from-gray-200 to-gray-300 text-gray-700 hover:from-gray-300 hover:to-gray-400'
                }`}>
                  {service.popular ? '🚀 Choose This!' : '✨ Select Package'}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-20 bg-gradient-to-br from-indigo-100 via-purple-50 to-pink-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-block bg-gradient-to-r from-indigo-400 to-purple-400 text-white px-6 py-2 rounded-full font-black text-sm mb-6 shadow-lg">
              📸 Check Out Our Magic! 📸
            </div>
            <h2 className="text-5xl font-black text-gray-900 mb-6">
              Before & After 
              <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">Wow Moments!</span>
            </h2>
            <p className="text-xl text-gray-600 font-bold max-w-2xl mx-auto">
              See the incredible transformations we create every single day! 🌟
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {[
              'https://images.pexels.com/photos/3689532/pexels-photo-3689532.jpeg?auto=compress&cs=tinysrgb&w=800',
              'https://images.pexels.com/photos/13065690/pexels-photo-13065690.jpeg?auto=compress&cs=tinysrgb&w=800',
              'https://images.pexels.com/photos/3766111/pexels-photo-3766111.jpeg?auto=compress&cs=tinysrgb&w=800',
              'https://images.pexels.com/photos/3954635/pexels-photo-3954635.jpeg?auto=compress&cs=tinysrgb&w=800',
              'https://images.pexels.com/photos/210182/pexels-photo-210182.jpeg?auto=compress&cs=tinysrgb&w=800',
              'https://images.pexels.com/photos/3689561/pexels-photo-3689561.jpeg?auto=compress&cs=tinysrgb&w=800'
            ].map((src, index) => (
              <div key={index} className="relative group overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-all transform hover:scale-105">
                <img 
                  src={src} 
                  alt={`Car wash transformation ${index + 1}`}
                  className="w-full h-64 object-cover transition-transform group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="bg-white/90 rounded-full px-4 py-2 text-center">
                      <span className="font-black text-gray-900">✨ Amazing Result!</span>
                    </div>
                  </div>
                </div>
                <div className="absolute top-4 right-4 bg-yellow-400 text-yellow-900 p-2 rounded-full">
                  <Star className="w-4 h-4" />
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <button className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white px-10 py-5 rounded-full font-black text-xl hover:from-indigo-600 hover:to-purple-700 transition-all transform hover:scale-110 shadow-2xl">
              📱 See More on Instagram!
            </button>
          </div>
        </div>
      </section>

      {/* Fun CTA Section */}
      <section className="py-20 bg-gradient-to-r from-orange-400 via-pink-500 to-purple-600 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        
        {/* Floating elements */}
        <div className="absolute top-10 left-10 w-20 h-20 bg-white/20 rounded-full animate-bounce"></div>
        <div className="absolute top-20 right-20 w-16 h-16 bg-yellow-300/30 rounded-full animate-bounce delay-500"></div>
        <div className="absolute bottom-20 left-20 w-24 h-24 bg-white/10 rounded-full animate-bounce delay-1000"></div>
        
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8 relative z-10">
          <h2 className="text-6xl font-black text-white mb-6">
            Ready for the 
            <span className="block">🌟 Ultimate Wash? 🌟</span>
          </h2>
          <p className="text-2xl text-white/90 mb-10 font-bold">
            Your car is calling for some TLC! Let's make it shine brighter than ever! ✨
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button className="bg-white text-purple-600 px-12 py-6 rounded-full font-black text-2xl hover:bg-gray-100 transition-all transform hover:scale-110 shadow-2xl">
              <Calendar className="w-7 h-7 inline mr-3" />
              🎯 Book Right Now!
            </button>
            <button className="bg-transparent border-4 border-white text-white px-12 py-6 rounded-full font-black text-2xl hover:bg-white hover:text-purple-600 transition-all transform hover:scale-110">
              <Phone className="w-7 h-7 inline mr-3" />
              📞 Call (555) WASH-FUN
            </button>
          </div>
          
          <div className="mt-10 bg-white/20 backdrop-blur-sm rounded-2xl p-6 inline-block">
            <p className="text-white font-bold text-lg">
              🕒 Open 7 Days a Week • 🌈 Rain or Shine • 😊 Always Smiling!
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gradient-to-br from-blue-50 to-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-block bg-gradient-to-r from-blue-400 to-green-400 text-white px-6 py-2 rounded-full font-black text-sm mb-6 shadow-lg">
              📞 Let's Chat! 📞
            </div>
            <h2 className="text-5xl font-black text-gray-900 mb-6">
              Come Say 
              <span className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">Hello!</span>
            </h2>
            <p className="text-xl text-gray-600 font-bold max-w-2xl mx-auto">
              Questions? Ideas? Just want to chat about cars? We're here and we're excited to hear from you! 🚗💬
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-white rounded-3xl shadow-2xl p-10 border-4 border-dashed border-blue-300">
              <h3 className="text-3xl font-black text-gray-900 mb-8 text-center">💌 Drop Us a Line!</h3>
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <input
                    type="text"
                    placeholder="Your Awesome Name "
                    className="w-full px-6 py-4 rounded-2xl border-3 border-gray-300 focus:ring-4 focus:ring-blue-300 focus:border-blue-500 font-medium text-lg"
                  />
                  <input
                    type="email"
                    placeholder="Your Email Address "
                    className="w-full px-6 py-4 rounded-2xl border-3 border-gray-300 focus:ring-4 focus:ring-blue-300 focus:border-blue-500 font-medium text-lg"
                  />
                </div>
                <input
                  type="text"
                  placeholder="What's This About? "
                  className="w-full px-6 py-4 rounded-2xl border-3 border-gray-300 focus:ring-4 focus:ring-blue-300 focus:border-blue-500 font-medium text-lg"
                />
                <textarea
                  rows={5}
                  placeholder="Tell us everything! We love hearing from you! 💭"
                  className="w-full px-6 py-4 rounded-2xl border-3 border-gray-300 focus:ring-4 focus:ring-blue-300 focus:border-blue-500 font-medium text-lg"
                ></textarea>
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-blue-500 to-green-500 text-white px-8 py-5 rounded-2xl font-black text-xl hover:from-blue-600 hover:to-green-600 transition-all transform hover:scale-105 shadow-xl"
                >
                  🚀 Send Our Message!
                </button>
              </form>
            </div>

            {/* Contact Info & Map */}
            <div>
              <div className="bg-white rounded-3xl shadow-2xl p-10 border-4 border-dashed border-green-300 mb-8">
                <h3 className="text-3xl font-black text-gray-900 mb-8 text-center">🗺️ Find Our Fun Zone!</h3>
                <div className="space-y-6">
                  <div className="flex items-start">
                    <div className="bg-gradient-to-br from-blue-400 to-blue-600 p-3 rounded-full mr-6 shadow-lg">
                      <MapPin className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="font-black text-gray-900 text-lg">🏠 Our Happy Place</p>
                      <p className="text-gray-600 font-medium">123 Sparkle Street<br />Wash City, Clean State 12345</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="bg-gradient-to-br from-green-400 to-green-600 p-3 rounded-full mr-6 shadow-lg">
                      <Phone className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="font-black text-gray-900 text-lg">📞 Ring Ring!</p>
                      <p className="text-gray-600 font-medium">(555) WASH-FUN<br />(555) 927-4386</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="bg-gradient-to-br from-purple-400 to-purple-600 p-3 rounded-full mr-6 shadow-lg">
                      <Mail className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="font-black text-gray-900 text-lg">✉️ Email Us!</p>
                      <p className="text-gray-600 font-medium">hello@sparklewash.com</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="bg-gradient-to-br from-gray-200 to-gray-300 rounded-3xl h-64 flex items-center justify-center shadow-xl border-4 border-dashed border-gray-400">
                <div className="text-center">
                  <MapPin className="w-16 h-16 text-gray-500 mx-auto mb-4" />
                  <p className="text-gray-600 font-black text-xl">🗺️ Interactive Map</p>
                  <p className="text-gray-500 font-medium">Google Maps goes here!</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-gray-800 to-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <div className="flex items-center space-x-3 mb-6">
                <div className="relative">
                  <div className="bg-gradient-to-br from-blue-500 to-cyan-400 p-3 rounded-full shadow-lg">
                    <Car className="w-8 h-8 text-white" />
                  </div>
                  <div className="absolute -top-1 -right-1 bg-yellow-400 rounded-full p-1">
                    <Sparkles className="w-4 h-4 text-yellow-800" />
                  </div>
                </div>
                <div>
                  <span className="text-2xl font-black">Sparkle Wash</span>
                  <div className="text-sm text-gray-400 font-medium">✨ Making Cars Shine Since 2020! ✨</div>
                </div>
              </div>
              <p className="text-gray-300 mb-6 max-w-md font-medium text-lg">
                🚗 Your car's best friend in town! We're not just washing cars - we're creating smiles, 
                one sparkle at a time! Come join our happy car family! 🌟
              </p>
              <div className="flex space-x-4">
                <div className="bg-blue-600 p-3 rounded-full hover:bg-blue-700 transition-colors cursor-pointer">
                  <Star className="w-6 h-6" />
                </div>
                <div className="bg-pink-600 p-3 rounded-full hover:bg-pink-700 transition-colors cursor-pointer">
                  <Heart className="w-6 h-6" />
                </div>
                <div className="bg-green-600 p-3 rounded-full hover:bg-green-700 transition-colors cursor-pointer">
                  <Smile className="w-6 h-6" />
                </div>
              </div>
            </div>
            
            <div>
              <h4 className="font-black text-xl mb-6 text-yellow-400">🔗 Quick Links</h4>
              <ul className="space-y-3 text-gray-300 font-medium">
                <li><a href="#home" className="hover:text-yellow-400 transition-colors text-lg">🏠 Home</a></li>
                <li><a href="#services" className="hover:text-yellow-400 transition-colors text-lg">🧽 Services</a></li>
                <li><a href="#pricing" className="hover:text-yellow-400 transition-colors text-lg">💰 Pricing</a></li>
                <li><a href="#gallery" className="hover:text-yellow-400 transition-colors text-lg">📸 Gallery</a></li>
                <li><a href="#contact" className="hover:text-yellow-400 transition-colors text-lg">📞 Contact</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-black text-xl mb-6 text-green-400">🕒 When We're Open</h4>
              <ul className="space-y-2 text-gray-300 font-medium">
                <li>Monday - Friday: 8AM - 7PM</li>
                <li>Saturday: 8AM - 6PM</li>
                <li>Sunday: 9AM - 5PM</li>
                <li className="text-yellow-400 font-black text-lg mt-4">🌟 Open Every Day!</li>
                <li className="text-green-400 font-bold">☔ Rain or Shine!</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t-4 border-dashed border-gray-700 mt-12 pt-8 text-center">
            <p className="text-gray-400 font-medium text-lg">
              &copy; 2025 Sparkle Wash • Made with 💖 for car lovers everywhere! 
              <span className="block mt-2 text-yellow-400 font-bold">🚗✨ Keep Sparkling! ✨🚗</span>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;