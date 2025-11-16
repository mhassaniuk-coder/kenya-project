import React, { useState, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { 
  MagnifyingGlassIcon,
  HomeIcon,
  ChartBarIcon,
  ShieldCheckIcon,
  CurrencyDollarIcon,
  WrenchScrewdriverIcon,
  UserGroupIcon,
  ArrowRightIcon,
  StarIcon,
  PlayIcon,
  CheckCircleIcon
} from '@heroicons/react/24/outline';
import UltimateParticleBackground from '../../components/common/UltimateParticleBackground';

const Home = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [propertyType, setPropertyType] = useState('');
  const [location, setLocation] = useState('');
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  
  const { isAuthenticated, user } = useAuth();
  const navigate = useNavigate();
  const heroRef = useRef(null);

  const handleSearch = (e) => {
    e.preventDefault();
    const searchParams = new URLSearchParams();
    
    if (searchQuery) searchParams.append('q', searchQuery);
    if (propertyType) searchParams.append('type', propertyType);
    if (location) searchParams.append('location', location);
    
    navigate(`/properties?${searchParams.toString()}`);
  };

  const features = [
    {
      icon: HomeIcon,
      title: 'Property Listings',
      description: 'Browse thousands of verified property listings with detailed information and high-quality photos.',
      gradient: 'from-blue-500 to-blue-700'
    },
    {
      icon: CurrencyDollarIcon,
      title: 'Secure Payments',
      description: 'Handle rent payments, deposits, and fees securely through our integrated payment system.',
      gradient: 'from-green-500 to-green-700'
    },
    {
      icon: WrenchScrewdriverIcon,
      title: 'Maintenance Management',
      description: 'Submit and track maintenance requests with real-time updates and professional service providers.',
      gradient: 'from-purple-500 to-purple-700'
    },
    {
      icon: ChartBarIcon,
      title: 'Analytics & Reports',
      description: 'Get detailed insights into your property performance, income, and market trends.',
      gradient: 'from-orange-500 to-orange-700'
    },
    {
      icon: ShieldCheckIcon,
      title: 'Secure & Reliable',
      description: 'Your data is protected with enterprise-grade security and 99.9% uptime guarantee.',
      gradient: 'from-red-500 to-red-700'
    },
    {
      icon: UserGroupIcon,
      title: '24/7 Support',
      description: 'Our dedicated support team is available around the clock to help with any questions.',
      gradient: 'from-indigo-500 to-indigo-700'
    }
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Property Owner',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=64&h=64&fit=crop&crop=face',
      rating: 5,
      text: 'HomeMe Kenya has revolutionized how I manage my rental properties. The automated rent collection and maintenance tracking have saved me countless hours.',
      gradient: 'from-pink-400 to-purple-500'
    },
    {
      name: 'Michael Chen',
      role: 'Tenant',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=64&h=64&fit=crop&crop=face',
      rating: 5,
      text: 'Finding my perfect apartment was so easy with HomeMe Kenya. The search filters and detailed property information made the decision simple.',
      gradient: 'from-blue-400 to-cyan-500'
    },
    {
      name: 'Grace Wanjiku',
      role: 'Property Agent',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=64&h=64&fit=crop&crop=face',
      rating: 5,
      text: 'As a property agent, this platform has streamlined my workflow. Managing multiple properties and tenants has never been this efficient.',
      gradient: 'from-green-400 to-emerald-500'
    }
  ];

  const stats = [
    { value: '10K+', label: 'Properties Listed', icon: '🏠' },
    { value: '25K+', label: 'Happy Users', icon: '😊' },
    { value: '500+', label: 'Property Agents', icon: '🤝' },
    { value: '99.9%', label: 'Uptime', icon: '⚡' }
  ];

  const handleMouseMove = (e) => {
    setMousePosition({ x: e.clientX, y: e.clientY });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900" onMouseMove={handleMouseMove}>
      <UltimateParticleBackground />
      
      {/* Hero Section */}
      <section 
        ref={heroRef}
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
      >
        {/* Advanced Background Effects */}
        <div className="absolute inset-0">
          <div 
            className="absolute -top-32 -left-32 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse"
            style={{ transform: `translate(${mousePosition.x * 0.02}px, ${mousePosition.y * 0.02}px)` }}
          />
          <div 
            className="absolute top-1/3 -right-40 w-[600px] h-[600px] bg-purple-500/10 rounded-full blur-3xl"
            style={{ transform: `translate(${-mousePosition.x * 0.015}px, ${mousePosition.y * 0.01}px)` }}
          />
          <div 
            className="absolute -bottom-32 left-1/3 w-80 h-80 bg-pink-500/15 rounded-full blur-3xl animate-bounce"
            style={{ transform: `translate(${mousePosition.x * 0.01}px, ${-mousePosition.y * 0.025}px)` }}
          />
        </div>

        <div className="container-base relative z-10">
          <div className="py-24 lg:py-32">
            <div className="grid lg:grid-cols-12 gap-16 items-center">
              {/* Enhanced Content */}
              <div className="lg:col-span-7 space-y-12">
                <div className="space-y-8">
                  <div className="inline-flex items-center px-6 py-3 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 text-sm font-medium text-white/90 shadow-2xl hover:bg-white/20 transition-all duration-300">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse mr-3"></div>
                    🏠 Kenya's Premier Property Platform
                  </div>
                  
                  <h1 className="text-5xl lg:text-7xl font-extrabold leading-tight tracking-tight text-white">
                    <span className="block">Discover. Apply. Manage.</span>
                    <span className="block bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent mt-2">
                      All-In-One Property Experience
                    </span>
                  </h1>
                  
                  <p className="text-xl lg:text-2xl text-white/80 leading-relaxed max-w-2xl font-medium">
                    Seamless search, transparent applications, secure payments and smart maintenance — supercharging how seekers, owners and agents connect.
                  </p>
                </div>

                {/* Ultimate Search/CTA Panel with Advanced Glassmorphism */}
                <form onSubmit={handleSearch} className="bg-white/10 backdrop-blur-xl border border-white/30 p-8 space-y-6 rounded-3xl shadow-2xl hover:bg-white/15 transition-all duration-300">
                  <div className="grid md:grid-cols-3 gap-6">
                    <div className="md:col-span-1">
                      <div className="relative group">
                        <MagnifyingGlassIcon className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-white/70 group-focus-within:text-white transition-colors" />
                        <input
                          type="text"
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          placeholder="Search properties..."
                          className="w-full pl-12 pr-4 py-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition-all duration-300 hover:bg-white/15"
                        />
                      </div>
                    </div>
                    <div>
                      <select
                        value={propertyType}
                        onChange={(e) => setPropertyType(e.target.value)}
                        className="w-full px-4 py-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl text-white focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition-all duration-300 hover:bg-white/15"
                      >
                        <option value="" className="bg-slate-800">All Types</option>
                        <option value="apartment" className="bg-slate-800">Apartment</option>
                        <option value="house" className="bg-slate-800">House</option>
                        <option value="studio" className="bg-slate-800">Studio</option>
                        <option value="commercial" className="bg-slate-800">Commercial</option>
                      </select>
                    </div>
                    <div>
                      <select
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        className="w-full px-4 py-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl text-white focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition-all duration-300 hover:bg-white/15"
                      >
                        <option value="" className="bg-slate-800">All Locations</option>
                        <option value="nairobi" className="bg-slate-800">Nairobi</option>
                        <option value="mombasa" className="bg-slate-800">Mombasa</option>
                        <option value="kisumu" className="bg-slate-800">Kisumu</option>
                        <option value="nakuru" className="bg-slate-800">Nakuru</option>
                        <option value="eldoret" className="bg-slate-800">Eldoret</option>
                      </select>
                    </div>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row gap-4">
                    <button 
                      type="submit" 
                      className="flex-1 flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-semibold rounded-2xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
                    >
                      <MagnifyingGlassIcon className="h-5 w-5" />
                      Find Properties
                    </button>
                    {!isAuthenticated ? (
                      <Link 
                        to="/auth/register" 
                        className="flex-1 flex items-center justify-center gap-3 px-8 py-4 bg-white/20 hover:bg-white/30 backdrop-blur-sm border border-white/30 text-white font-semibold rounded-2xl transition-all duration-300 transform hover:scale-105"
                      >
                        <ArrowRightIcon className="h-5 w-5" />
                        Get Started
                      </Link>
                    ) : (
                      <Link
                        to={user?.role === 'seeker' ? '/properties' : `/${user.role}/dashboard`}
                        className="flex-1 flex items-center justify-center gap-3 px-8 py-4 bg-white/20 hover:bg-white/30 backdrop-blur-sm border border-white/30 text-white font-semibold rounded-2xl transition-all duration-300 transform hover:scale-105"
                      >
                        <ArrowRightIcon className="h-5 w-5" />
                        {user?.role === 'seeker' ? 'Browse' : 'Dashboard'}
                      </Link>
                    )}
                  </div>
                </form>

                {/* Enhanced Stats with 3D Effects */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-8">
                  {stats.map((stat, index) => (
                    <div 
                      key={index} 
                      className="text-center group bg-white/10 backdrop-blur-xl rounded-3xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-500 transform hover:scale-105 hover:rotate-1 shadow-xl hover:shadow-2xl"
                    >
                      <div className="text-4xl mb-2">{stat.icon}</div>
                      <div className="text-3xl font-bold text-white group-hover:scale-110 transition-transform duration-300 group-hover:text-cyan-300">
                        {stat.value}
                      </div>
                      <div className="text-sm text-white/80 font-medium mt-2 group-hover:text-white transition-colors">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Ultimate Visual Showcase */}
              <div className="lg:col-span-5 relative">
                <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/20 overflow-hidden relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-purple-500/20 pointer-events-none" />
                  
                  {/* Morphing Animation Elements */}
                  <div className="absolute top-4 right-4 w-24 h-24 bg-gradient-to-br from-cyan-400/30 to-purple-500/30 rounded-full blur-xl animate-pulse" />
                  <div className="absolute bottom-4 left-4 w-16 h-16 bg-gradient-to-br from-pink-400/30 to-orange-500/30 rounded-full blur-xl animate-bounce" />
                  
                  <div className="space-y-6 relative z-10">
                    <h3 className="text-2xl font-bold text-white mb-6 bg-gradient-to-r from-cyan-300 to-purple-300 bg-clip-text text-transparent">
                      Featured Properties
                    </h3>
                    {[1, 2, 3].map((item, index) => (
                      <div 
                        key={item} 
                        className="bg-white/20 backdrop-blur-sm p-6 rounded-2xl border border-white/20 hover:bg-white/30 transition-all duration-300 transform hover:scale-105 hover:rotate-1"
                      >
                        <div className="flex items-center space-x-4">
                          <div className={`w-16 h-16 bg-gradient-to-br ${['from-cyan-400 to-blue-600', 'from-purple-400 to-pink-600', 'from-green-400 to-teal-600'][index]} rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-lg transform group-hover:rotate-12 transition-transform duration-300`}>
                            🏠
                          </div>
                          <div className="flex-1">
                            <h4 className="font-semibold text-white group-hover:text-cyan-300 transition-colors">Premium {item}BR Apartment</h4>
                            <p className="text-white/70 text-sm">Westlands, Nairobi</p>
                            <p className="text-cyan-300 font-bold text-lg">KSh {25000 + (item * 5000)}/month</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/60 rounded-full mt-2 animate-bounce"></div>
          </div>
        </div>
      </section>

      {/* Ultimate Features Section */}
      <section 
        className="py-32 relative overflow-hidden theme-bg-secondary"
        data-animate="features-section"
      >
        {/* Advanced Background Elements */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-blue-400/20 to-purple-500/20 rounded-full blur-3xl -translate-x-48 -translate-y-48 animate-pulse" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-br from-pink-400/20 to-orange-500/20 rounded-full blur-3xl translate-x-48 translate-y-48 animate-pulse" />
        
        <div className="container-base relative">
          <div className="text-center mb-20">
            <div className="inline-flex items-center px-6 py-3 rounded-full bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-200/20 theme-text-tertiary text-sm font-medium mb-6 backdrop-blur-xl bg-white/10">
              ✨ Feature Highlights
            </div>
            <h2 className="text-4xl lg:text-6xl font-bold theme-text-primary mb-6 tracking-tight bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Everything You Need in One Platform
            </h2>
            <p className="text-xl lg:text-2xl theme-text-secondary max-w-4xl mx-auto leading-relaxed font-medium">
              From finding your dream home to managing properties efficiently, we provide all the tools you need for a seamless experience.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group bg-white/10 backdrop-blur-xl p-8 rounded-3xl border border-white/20 hover:border-white/40 transition-all duration-500 hover:shadow-2xl hover:shadow-blue-500/20 hover:-translate-y-4 transform hover:scale-105"
              >
                <div className="flex items-start space-x-6 mb-6">
                  <div className="flex-shrink-0">
                    <div className={`p-4 bg-gradient-to-br ${feature.gradient} rounded-2xl group-hover:scale-110 transition-all duration-300 shadow-lg group-hover:shadow-2xl`}>
                      <feature.icon className="h-8 w-8 text-white" />
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-xl font-bold theme-text-primary mb-3 group-hover:text-blue-500 transition-colors duration-300">
                      {feature.title}
                    </h3>
                  </div>
                </div>
                <p className="theme-text-secondary leading-relaxed text-base group-hover:text-blue-600 transition-colors duration-300">
                  {feature.description}
                </p>
                
                <div className="mt-6 flex items-center text-sm font-medium text-blue-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span>Learn more</span>
                  <ArrowRightIcon className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ultimate Process Section */}
      <section 
        className="py-32 relative overflow-hidden theme-bg-elevated"
        data-animate="process-section"
      >
        {/* Dynamic Background */}
        <div className="absolute top-1/2 left-0 w-96 h-96 bg-gradient-to-r from-cyan-400/10 to-blue-500/10 rounded-full blur-3xl -translate-x-48 -translate-y-48 animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-gradient-to-l from-purple-400/10 to-pink-500/10 rounded-full blur-3xl translate-y-36 animate-pulse" />
        
        <div className="container-base relative">
          <div className="text-center mb-20">
            <div className="inline-flex items-center px-6 py-3 rounded-full bg-gradient-to-r from-cyan-500/10 to-purple-500/10 border border-cyan-200/20 theme-text-tertiary text-sm font-medium mb-6 backdrop-blur-xl bg-white/10">
              🚀 Simple Process
            </div>
            <h2 className="text-4xl lg:text-6xl font-bold theme-text-primary mb-6 tracking-tight bg-gradient-to-r from-cyan-600 to-purple-600 bg-clip-text text-transparent">
              How It Works
            </h2>
            <p className="text-xl lg:text-2xl theme-text-secondary max-w-4xl mx-auto leading-relaxed font-medium">
              Getting started with HomeMe Kenya is simple. Follow these easy steps to find or manage your properties.
            </p>
          </div>

          <div className="relative">
            {/* Animated Connection Line */}
            <div className="hidden lg:block absolute top-24 left-1/2 transform -translate-x-1/2 w-1 h-48 bg-gradient-to-b from-cyan-400 via-purple-400 to-pink-400 rounded-full shadow-lg animate-pulse" />
            
            <div className="grid md:grid-cols-3 gap-12 lg:gap-8">
              {/* Step 1 */}
              <div className="relative group">
                <div className="text-center">
                  <div className="relative inline-flex items-center justify-center w-24 h-24 mb-8">
                    <div className="absolute inset-0 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-2xl transform rotate-6 group-hover:rotate-12 transition-transform duration-300 animate-pulse" />
                    <div className="absolute inset-0 bg-gradient-to-br from-cyan-500 to-blue-700 rounded-2xl transform -rotate-3 group-hover:-rotate-6 transition-transform duration-300" />
                    <div className="relative w-20 h-20 bg-white/20 backdrop-blur-xl rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300 bg-white/20">
                      <span className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-600 bg-clip-text text-transparent">1</span>
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold theme-text-primary mb-6 group-hover:text-cyan-500 transition-colors duration-300">
                    Create Your Account
                  </h3>
                  <p className="theme-text-secondary leading-relaxed text-lg group-hover:text-cyan-600 transition-colors duration-300">
                    Sign up for free and choose your role - whether you're looking for a home, managing properties, or offering rental services.
                  </p>
                </div>
              </div>

              {/* Step 2 */}
              <div className="relative group">
                <div className="text-center">
                  <div className="relative inline-flex items-center justify-center w-24 h-24 mb-8">
                    <div className="absolute inset-0 bg-gradient-to-br from-purple-400 to-pink-600 rounded-2xl transform rotate-6 group-hover:rotate-12 transition-transform duration-300 animate-pulse" />
                    <div className="absolute inset-0 bg-gradient-to-br from-purple-500 to-pink-700 rounded-2xl transform -rotate-3 group-hover:-rotate-6 transition-transform duration-300" />
                    <div className="relative w-20 h-20 bg-white/20 backdrop-blur-xl rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300 bg-white/20">
                      <span className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">2</span>
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold theme-text-primary mb-6 group-hover:text-purple-500 transition-colors duration-300">
                    Browse or List Properties
                  </h3>
                  <p className="theme-text-secondary leading-relaxed text-lg group-hover:text-purple-600 transition-colors duration-300">
                    Search for your perfect home using our advanced filters or list your properties to reach thousands of potential tenants.
                  </p>
                </div>
              </div>

              {/* Step 3 */}
              <div className="relative group">
                <div className="text-center">
                  <div className="relative inline-flex items-center justify-center w-24 h-24 mb-8">
                    <div className="absolute inset-0 bg-gradient-to-br from-green-400 to-emerald-600 rounded-2xl transform rotate-6 group-hover:rotate-12 transition-transform duration-300 animate-pulse" />
                    <div className="absolute inset-0 bg-gradient-to-br from-green-500 to-emerald-700 rounded-2xl transform -rotate-3 group-hover:-rotate-6 transition-transform duration-300" />
                    <div className="relative w-20 h-20 bg-white/20 backdrop-blur-xl rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300 bg-white/20">
                      <span className="text-3xl font-bold bg-gradient-to-r from-green-400 to-emerald-600 bg-clip-text text-transparent">3</span>
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold theme-text-primary mb-6 group-hover:text-green-500 transition-colors duration-300">
                    Manage Everything Online
                  </h3>
                  <p className="theme-text-secondary leading-relaxed text-lg group-hover:text-green-600 transition-colors duration-300">
                    Handle applications, payments, maintenance requests, and communications all through our intuitive dashboard.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Ultimate Testimonials Section */}
      <section 
        className="py-32 relative overflow-hidden theme-bg-secondary"
        data-animate="testimonials-section"
      >
        {/* Advanced Background */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-l from-purple-400/20 to-cyan-400/20 rounded-full blur-3xl translate-x-32 -translate-y-32 animate-pulse" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-gradient-to-r from-green-400/20 to-blue-400/20 rounded-full blur-3xl -translate-x-32 translate-y-32 animate-pulse" />
        
        <div className="container-base relative">
          <div className="text-center mb-20">
            <div className="inline-flex items-center px-6 py-3 rounded-full bg-gradient-to-r from-green-500/10 to-cyan-500/10 border border-green-200/20 theme-text-tertiary text-sm font-medium mb-6 backdrop-blur-xl bg-white/10">
              💬 Customer Stories
            </div>
            <h2 className="text-4xl lg:text-6xl font-bold theme-text-primary mb-6 tracking-tight bg-gradient-to-r from-green-600 to-cyan-600 bg-clip-text text-transparent">
              What Our Users Say
            </h2>
            <p className="text-xl lg:text-2xl theme-text-secondary max-w-4xl mx-auto leading-relaxed font-medium">
              Don't just take our word for it. Here's what property owners, tenants, and agents have to say about HomeMe Kenya.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="group bg-white/10 backdrop-blur-xl p-8 rounded-3xl border border-white/20 hover:border-white/40 transition-all duration-500 hover:shadow-2xl hover:shadow-purple-500/20 hover:-translate-y-4 transform hover:scale-105 relative overflow-hidden"
              >
                {/* Quote Icon */}
                <div className="absolute top-4 right-4 text-white/20 text-8xl font-serif leading-none">
                  "
                </div>
                
                {/* Stars */}
                <div className="flex space-x-1 mb-6 relative z-10">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <StarIcon key={i} className="h-5 w-5 text-yellow-400 fill-current transform hover:scale-110 transition-transform duration-200" />
                  ))}
                </div>

                {/* Testimonial Text */}
                <p className="theme-text-secondary mb-8 leading-relaxed text-lg relative z-10 group-hover:text-green-600 transition-colors duration-300">
                  "{testimonial.text}"
                </p>

                {/* Author */}
                <div className="flex items-center space-x-4 relative z-10">
                  <div className="relative">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="h-16 w-16 rounded-2xl object-cover shadow-lg group-hover:shadow-xl transition-shadow duration-300 ring-2 ring-white/20 group-hover:ring-white/40"
                    />
                    <div className={`absolute inset-0 bg-gradient-to-br ${testimonial.gradient} opacity-0 group-hover:opacity-20 rounded-2xl transition-opacity duration-300`} />
                  </div>
                  <div className="flex-1">
                    <div className="font-bold theme-text-primary text-lg group-hover:text-green-500 transition-colors duration-300">
                      {testimonial.name}
                    </div>
                    <div className="text-sm theme-text-tertiary font-medium group-hover:text-green-600 transition-colors">
                      {testimonial.role}
                    </div>
                  </div>
                  <div className="text-2xl opacity-40 group-hover:opacity-100 transition-opacity duration-300">
                    {index === 0 ? '🏠' : index === 1 ? '🏢' : '🤝'}
                  </div>
                </div>
                
                {/* Bottom Accent */}
                <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
              </div>
            ))}
          </div>
          
          {/* Trust Indicators */}
          <div className="mt-16 text-center">
            <div className="inline-flex items-center gap-8 px-8 py-4 bg-white/10 backdrop-blur-xl rounded-3xl border border-white/20 bg-white/10">
              <div className="flex items-center gap-2">
                <div className="flex -space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="w-8 h-8 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full border-2 border-white flex items-center justify-center shadow-lg">
                      <StarIcon className="h-4 w-4 text-white fill-current" />
                    </div>
                  ))}
                </div>
                <span className="text-sm font-medium theme-text-primary">4.9/5 Rating</span>
              </div>
              <div className="w-px h-6 bg-white/30" />
              <div className="text-sm font-medium theme-text-secondary">
                <span className="font-bold text-green-500">10K+</span> Happy Customers
              </div>
              <div className="w-px h-6 bg-white/30" />
              <div className="text-sm font-medium theme-text-secondary">
                <span className="font-bold text-cyan-500">99.9%</span> Uptime
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Ultimate CTA Section */}
      <section 
        className="py-32 bg-gradient-to-br from-blue-900 via-purple-900 to-pink-900 relative overflow-hidden"
        data-animate="cta-section"
      >
        {/* Multiple Dynamic Background Effects */}
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-cyan-400/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] bg-pink-500/10 rounded-full blur-3xl animate-bounce" />
        <div className="absolute top-1/2 left-1/4 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute top-1/3 right-1/3 w-48 h-48 bg-blue-500/15 rounded-full blur-2xl animate-pulse" />
        
        <div className="container-base relative">
          <div className="text-center">
            {/* Ultimate CTA Badge */}
            <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 text-white/90 text-sm font-medium mb-8 hover:bg-white/20 transition-all duration-300 bg-white/10">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              Limited Time Offer
            </div>
            
            {/* Ultimate Main Heading */}
            <h2 className="text-5xl lg:text-7xl font-extrabold text-white mb-8 leading-tight tracking-tight">
              <span className="block">Ready to Get Started?</span>
              <span className="block bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent mt-2">
                Your Dream Property Awaits
              </span>
            </h2>
            
            {/* Ultimate Description */}
            <p className="text-xl lg:text-2xl text-white/80 max-w-4xl mx-auto mb-12 leading-relaxed font-medium">
              Join thousands of users who trust HomeMe Kenya for their property management needs. Start your journey today with our comprehensive platform.
            </p>
            
            {/* Ultimate CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
              {!isAuthenticated ? (
                <>
                  <Link
                    to="/auth/register"
                    className="group relative flex items-center justify-center gap-3 px-10 py-6 bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 text-white font-bold text-lg rounded-2xl transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-cyan-500/25"
                  >
                    <span>Start Free Trial</span>
                    <ArrowRightIcon className="h-6 w-6 group-hover:translate-x-1 transition-transform duration-300" />
                    <div className="absolute inset-0 bg-cyan-400 rounded-2xl blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-300 -z-10"></div>
                  </Link>
                  
                  <Link
                    to="/properties"
                    className="group flex items-center justify-center gap-3 px-10 py-6 bg-white/10 hover:bg-white/20 backdrop-blur-xl border border-white/30 text-white font-bold text-lg rounded-2xl transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-2xl"
                  >
                    <PlayIcon className="h-6 w-6" />
                    <span>Browse Properties</span>
                    <ArrowRightIcon className="h-6 w-6 group-hover:translate-x-1 transition-transform duration-300" />
                  </Link>
                </>
              ) : (
                <Link
                  to={user?.role === 'seeker' ? '/properties' : `/${user.role}/dashboard`}
                  className="group flex items-center justify-center gap-3 px-10 py-6 bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 text-white font-bold text-lg rounded-2xl transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-cyan-500/25"
                >
                  <span>{user?.role === 'seeker' ? 'Find Properties' : 'Go to Dashboard'}</span>
                  <ArrowRightIcon className="h-6 w-6 group-hover:translate-x-1 transition-transform duration-300" />
                  <div className="absolute inset-0 bg-cyan-400 rounded-2xl blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-300 -z-10"></div>
                </Link>
              )}
            </div>
            
            {/* Ultimate Trust Indicators */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-8 text-white/70">
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full border-2 border-white flex items-center justify-center text-xs text-white font-bold shadow-lg">
                      <StarIcon className="h-5 w-5 fill-current" />
                    </div>
                  ))}
                </div>
                <span className="font-semibold">4.9/5 Customer Rating</span>
              </div>
              
              <div className="hidden sm:block w-px h-8 bg-white/30"></div>
              
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center shadow-lg">
                  <CheckCircleIcon className="h-6 w-6 text-white" />
                </div>
                <span className="font-semibold">10,000+ Happy Users</span>
              </div>
              
              <div className="hidden sm:block w-px h-8 bg-white/30"></div>
              
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center shadow-lg">
                  <span className="text-white font-bold text-sm">⚡</span>
                </div>
                <span className="font-semibold">99.9% Uptime</span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Ultimate Decorative Elements */}
        <div className="absolute bottom-0 left-0 w-full h-2 bg-gradient-to-r from-cyan-400 via-white/50 to-purple-400"></div>
        <div className="absolute top-0 right-0 w-full h-1 bg-gradient-to-r from-pink-400 via-white/30 to-cyan-400"></div>
      </section>
    </div>
  );
};

export default Home;