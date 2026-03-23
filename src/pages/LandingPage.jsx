import React, { useEffect, useState, useRef } from 'react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { toast } from 'sonner';
import {
  Leaf,
  Lightbulb,
  Home,
  Trees,
  Fence,
  Sun,
  Phone,
  Mail,
  MapPin,
  CheckCircle,
  ClipboardList,
  DollarSign,
  Calendar,
  Users
} from 'lucide-react';

function Reveal({ children, className = '', delayMs = 0 }) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
    if (prefersReducedMotion) {
      setIsVisible(true);
      return;
    }

    if (!('IntersectionObserver' in window)) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect(); // animate once
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delayMs}ms` }}
      className={[
        'transition-all duration-700 ease-out',
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6',
        className,
      ].join(' ')}
    >
      {children}
    </div>
  );
}

const LandingPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const services = [
    {
      title: 'Landscape Design',
      image: 'https://images.unsplash.com/photo-1595387426256-cc153122a6f1',
      icon: <Trees className="w-6 h-6" />
    },
    {
      title: 'Wood & Metal Fencing',
      image: 'https://images.unsplash.com/photo-1593285247650-cd7bb44adcfd',
      icon: <Fence className="w-6 h-6" />
    },
    {
      title: 'Lawn Maintenance',
      image: 'https://images.pexels.com/photos/3280082/pexels-photo-3280082.jpeg',
      icon: <Leaf className="w-6 h-6" />
    },
    {
      title: 'Outdoor Living',
      image: 'https://images.unsplash.com/photo-1662557499709-a8d7ef6d7d5e',
      icon: <Home className="w-6 h-6" />
    },
    {
      title: 'Landscape Lighting',
      image: 'https://images.pexels.com/photos/698317/pexels-photo-698317.jpeg',
      icon: <Lightbulb className="w-6 h-6" />
    },
    {
      title: 'Patios & Pergolas',
      image: 'https://images.pexels.com/photos/4713248/pexels-photo-4713248.jpeg',
      icon: <Sun className="w-6 h-6" />
    }
  ];

  const processSteps = [
    {
      icon: <ClipboardList className="w-10 h-10" />,
      title: 'Consultation',
      description: 'We help you determine what kind of landscape you need'
    },
    {
      icon: <DollarSign className="w-10 h-10" />,
      title: 'Budget Planning',
      description: 'We come up with the most budget-friendly solution'
    },
    {
      icon: <CheckCircle className="w-10 h-10" />,
      title: 'Written Contract',
      description: 'Our administrative team generates a written contract with the project timeline'
    },
    {
      icon: <Calendar className="w-10 h-10" />,
      title: 'Project Planning',
      description: 'We finish the project according to plan'
    },
    {
      icon: <Users className="w-10 h-10" />,
      title: 'Follow-up',
      description: 'Our team follows up on the finished job to ensure satisfaction'
    }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    // Mock form submission
    toast.success('Thank you! We will contact you soon.');
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="landing-page">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm shadow-sm z-50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-green-600 to-green-700 rounded-full flex items-center justify-center">
                <Trees className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Little Man Landscaping</h1>
                <p className="text-xs text-green-700">LLC</p>
              </div>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a href="#home" className="text-gray-700 hover:text-green-600 font-medium transition-colors">Home</a>
              <a href="#about" className="text-gray-700 hover:text-green-600 font-medium transition-colors">About Us</a>
              <a href="#services" className="text-gray-700 hover:text-green-600 font-medium transition-colors">Our Services</a>
              <a href="#process" className="text-gray-700 hover:text-green-600 font-medium transition-colors">Process</a>
              <a href="#contact" className="text-gray-700 hover:text-green-600 font-medium transition-colors">Contact Us</a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero-section relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1661858603890-def4d23e6542" 
            alt="Lush green grass"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/50"></div>
        </div>
        
        <Reveal className="relative z-10 text-center px-6 max-w-4xl">
          <h2 className="text-6xl md:text-7xl font-bold mb-4">
            <span className="text-green-400">THE RIGHT CHOICE</span>
            <br />
            <span className="text-white">THE FIRST TIME!</span>
          </h2>
          <p className="text-white text-lg md:text-xl mb-3 max-w-2xl mx-auto">
            Making Residences Look Spectacular Since 2017
          </p>
          <p className="text-white/90 text-base md:text-lg mb-8 max-w-2xl mx-auto">
            Our expertise and experience guarantees your complete satisfaction
          </p>
          <Button 
            onClick={scrollToContact}
            size="lg"
            className="bg-green-600 hover:bg-green-700 text-white px-8 py-6 text-lg font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all"
          >
            Contact Us Today →
          </Button>
        </Reveal>

        {/* Organic wave transition */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" className="w-full h-24 fill-current text-amber-50">
            <path d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z"></path>
          </svg>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-amber-50 relative overflow-hidden">
        {/* Decorative leaves */}
        <div className="absolute top-10 left-10 opacity-10">
          <Leaf className="w-32 h-32 text-green-600 transform rotate-12" />
        </div>
        <div className="absolute bottom-10 right-10 opacity-10">
          <Leaf className="w-40 h-40 text-green-600 transform -rotate-45" />
        </div>

        <div className="container mx-auto px-6">
          <Reveal className="max-w-3xl mx-auto text-center" delayMs={100}>
            <h2 className="text-5xl font-bold text-gray-900 mb-6">About Us</h2>
            <div className="w-24 h-1 bg-green-600 mx-auto mb-8"></div>
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              <span className="font-semibold text-green-700">Little Man Landscaping LLC</span> specializes in providing top-notch landscaping and lawn care services tailored to homeowners and residential properties.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              With <span className="font-semibold text-green-700">eight years of experience</span>, we are committed to delivering professional work and exceptional customer service. Our team takes pride in transforming outdoor spaces into beautiful, sustainable landscapes that exceed our clients' expectations.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-white relative">
        {/* Grass texture overlay */}
        <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-amber-50 to-transparent"></div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-gray-900 mb-6">Services We Provide</h2>
            <div className="w-24 h-1 bg-green-600 mx-auto"></div>
          </div>

          <Reveal delayMs={150} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {services.map((service, index) => (
              <Card
                key={index}
                className="group overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer border-2 border-transparent hover:border-green-500"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center text-white shadow-lg">
                        {service.icon}
                      </div>
                      <h3 className="text-xl font-bold text-white">{service.title}</h3>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </Reveal>

          <div className="text-center mt-12">
            <Button 
              onClick={scrollToContact}
              className="bg-green-600 hover:bg-green-700 text-white px-8 py-6 text-lg font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all"
            >
              View All Services →
            </Button>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section id="process" className="py-20 bg-gradient-to-b from-amber-900 to-stone-900 relative overflow-hidden">
        {/* Soil texture effect */}
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: 'url("data:image/svg+xml,%3Csvg width="100" height="100" xmlns="http://www.w3.org/2000/svg"%3E%3Cfilter id="noise"%3E%3CfeTurbulence baseFrequency="0.9" numOctaves="4"/%3E%3C/filter%3E%3Crect width="100" height="100" filter="url(%23noise)" opacity="0.4"/%3E%3C/svg%3E")',
        }}></div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-white mb-6">How Little Man Landscaping Works</h2>
            <div className="w-24 h-1 bg-green-500 mx-auto"></div>
          </div>

          <Reveal delayMs={200} className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {processSteps.map((step, index) => (
                <div key={index} className="flex items-start space-x-6">
                  <div className="flex-shrink-0">
                    <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center text-white shadow-2xl border-4 border-green-400/30">
                      {step.icon}
                    </div>
                  </div>
                  <div className="flex-1 pt-2">
                    <h3 className="text-2xl font-bold text-white mb-3">{step.title}</h3>
                    <p className="text-gray-300 text-base leading-relaxed">{step.description}</p>
                  </div>
                  {index < processSteps.length - 1 && (
                    <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2">
                      <div className="w-1 h-12 bg-green-500/30"></div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Grass transition at bottom */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 100" className="w-full h-20 fill-current text-green-50">
            <path d="M0,32L80,37.3C160,43,320,53,480,58.7C640,64,800,64,960,56C1120,48,1280,32,1360,24L1440,16L1440,100L1360,100C1280,100,1120,100,960,100C800,100,640,100,480,100C320,100,160,100,80,100L0,100Z"></path>
          </svg>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-green-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-gray-900 mb-6">Contact Us</h2>
            <div className="w-24 h-1 bg-green-600 mx-auto mb-4"></div>
            <p className="text-lg text-gray-700">Get in touch for a free consultation</p>
          </div>

          <Reveal delayMs={250} className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h3 className="text-3xl font-bold text-gray-900 mb-6">Get In Touch</h3>
                <p className="text-gray-700 text-lg mb-8">
                  Ready to transform your outdoor space? Contact us today for a free consultation and quote.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Phone</h4>
                    <a href="tel:+17207552955" className="text-green-700 hover:text-green-800 text-lg font-medium">
                      +1 720-755-2955
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Address</h4>
                    <p className="text-gray-700">
                      1100 Dakin St<br />
                      Denver, CO 80221<br />
                      United States
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Email</h4>
                    <a href="mailto:info@littlemanlandscaping.com" className="text-green-700 hover:text-green-800">
                      info@littlemanlandscaping.com
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <Card className="p-8 shadow-xl rounded-2xl border-2 border-green-100">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-gray-900 mb-2">
                    Full Name *
                  </label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full border-gray-300 focus:border-green-600 focus:ring-green-600"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-gray-900 mb-2">
                    Email Address *
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full border-gray-300 focus:border-green-600 focus:ring-green-600"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-gray-900 mb-2">
                    Phone Number *
                  </label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full border-gray-300 focus:border-green-600 focus:ring-green-600"
                    placeholder="+1 (555) 123-4567"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-gray-900 mb-2">
                    Message *
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    className="w-full border-gray-300 focus:border-green-600 focus:ring-green-600 resize-none"
                    placeholder="Tell us about your landscaping needs..."
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-green-600 hover:bg-green-700 text-white py-6 text-lg font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all"
                >
                  Send Message
                </Button>
              </form>
            </Card>
          </Reveal>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-b from-stone-900 to-black text-white py-12">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center">
                  <Trees className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-bold">Little Man Landscaping</h3>
                  <p className="text-xs text-green-400">LLC</p>
                </div>
              </div>
              <p className="text-gray-400 text-sm">
                Professional landscaping and lawn care services for residential properties in Denver, CO.
              </p>
            </div>

            <div>
              <h4 className="font-semibold text-lg mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li><a href="#home" className="text-gray-400 hover:text-green-400 transition-colors">Home</a></li>
                <li><a href="#about" className="text-gray-400 hover:text-green-400 transition-colors">About Us</a></li>
                <li><a href="#services" className="text-gray-400 hover:text-green-400 transition-colors">Services</a></li>
                <li><a href="#contact" className="text-gray-400 hover:text-green-400 transition-colors">Contact</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-lg mb-4">Contact Info</h4>
              <ul className="space-y-3 text-gray-400 text-sm">
                <li className="flex items-start space-x-2">
                  <Phone className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <span>+1 720-755-2955</span>
                </li>
                <li className="flex items-start space-x-2">
                  <MapPin className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                  <span>1100 Dakin St, Denver, CO 80221</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center">
            <p className="text-gray-400 text-sm">
              © 2024 Little Man Landscaping LLC. All rights reserved. | 8 Years of Excellence
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
