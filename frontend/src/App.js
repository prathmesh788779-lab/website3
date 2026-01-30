import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Star, MapPin, Phone, Mail, MessageCircle, Menu, X, Calendar, Users, ExternalLink, Award, Sparkles, Users as UsersIcon, Waves, Utensils, Car, Wifi } from "lucide-react";
import { Toaster, toast } from "sonner";
import "@/App.css";

const CONTACT_PHONE = "6282427265";
const WHATSAPP_NUMBER = "916282427265";

// Image URLs
const IMAGES = {
  hero: "https://customer-assets.emergentagent.com/job_90af5f01-ade8-433a-b64b-3c2a14dec63c/artifacts/87x14u9a_Screenshot%202026-01-30%20134758.png",
  aerial: "https://customer-assets.emergentagent.com/job_90af5f01-ade8-433a-b64b-3c2a14dec63c/artifacts/lujrcf3u_Screenshot%202026-01-30%20135506.png",
  room1: "https://customer-assets.emergentagent.com/job_90af5f01-ade8-433a-b64b-3c2a14dec63c/artifacts/krd9rdnq_Screenshot%202026-01-30%20134915.png",
  room2: "https://customer-assets.emergentagent.com/job_90af5f01-ade8-433a-b64b-3c2a14dec63c/artifacts/5yhcklsi_Screenshot%202026-01-30%20134947.png",
  pool: "https://customer-assets.emergentagent.com/job_90af5f01-ade8-433a-b64b-3c2a14dec63c/artifacts/ikclnp1k_Screenshot%202026-01-30%20134846.png",
  wedding: "https://images.unsplash.com/photo-1766393524464-e5eb1b05e4c8?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1ODR8MHwxfHNlYXJjaHw0fHxsdXh1cnklMjBob3RlbCUyMHdlZGRpbmclMjByZWNlcHRpb24lMjBvdXRkb29yJTIwZWxlZ2FudHxlbnwwfHx8fDE3Njk3NjUyNjR8MA&ixlib=rb-4.1.0&q=85",
};

// Animated Section Component
const AnimatedSection = ({ children, className = "", delay = 0 }) => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, ease: "easeOut", delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

// Booking Modal Component
const BookingModal = ({ isOpen, onClose }) => {
  const otaLinks = [
    {
      name: "Expedia",
      url: "https://www.expedia.co.in/Nagpur-Hotels-Silver-Stone-Park-Resort.h107797384.Hotel-Information",
      color: "bg-[#00355f]",
    },
    {
      name: "Agoda",
      url: "https://www.agoda.com/silver-stone-park-resort/hotel/khapri-in.html",
      color: "bg-[#5542f6]",
    },
    {
      name: "BedroomVillas",
      url: "https://www.bedroomvillas.com/property/silver-stone-park-resort/EP-107797384",
      color: "bg-[#2d3748]",
    },
  ];

  if (!isOpen) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      data-testid="booking-modal"
    >
      <div className="absolute inset-0 bg-navy/90 backdrop-blur-md" onClick={onClose} />
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="relative w-full max-w-md bg-white shadow-2xl"
      >
        <button onClick={onClose} className="absolute top-4 right-4 p-2 hover:bg-gray-100 transition-colors z-10" data-testid="close-booking-modal">
          <X size={24} className="text-navy" />
        </button>
        <div className="bg-navy text-white px-8 py-6">
          <p className="text-gold text-xs tracking-[0.3em] uppercase mb-1 font-cormorant">Reserve Your Stay</p>
          <h2 className="text-2xl font-playfair">Book Your Experience</h2>
        </div>
        <div className="p-8">
          <p className="text-gray-600 text-sm mb-6 text-center">Choose your preferred booking platform:</p>
          <div className="space-y-3">
            {otaLinks.map((ota) => (
              <button
                key={ota.name}
                onClick={() => window.open(ota.url, "_blank", "noopener,noreferrer")}
                className={`w-full ${ota.color} text-white py-4 flex items-center justify-center gap-3 hover:opacity-90 transition-all hover:scale-[1.02] group`}
                data-testid={`book-via-${ota.name.toLowerCase()}`}
              >
                <span className="text-sm font-semibold tracking-wide uppercase">Book via {ota.name}</span>
                <ExternalLink size={16} className="opacity-60 group-hover:opacity-100 transition-opacity" />
              </button>
            ))}
          </div>
          <p className="text-center text-xs text-gray-400 mt-6">You will be redirected to our trusted booking partners</p>
        </div>
      </motion.div>
    </motion.div>
  );
};

// Header Component
const Header = ({ onBookNow }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setIsMobileMenuOpen(false);
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? "bg-navy/95 backdrop-blur-md shadow-lg py-3" : "bg-transparent py-5"}`} data-testid="main-header">
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div className="text-white">
          <h1 className="text-xl md:text-2xl font-playfair font-semibold tracking-wide">Silver Stone Park</h1>
          <p className="text-xs tracking-[0.3em] text-gold uppercase">Resort</p>
        </div>
        <nav className="hidden lg:flex items-center gap-8">
          {["About", "Rooms", "Amenities", "Gallery", "Contact"].map((item) => (
            <button key={item} onClick={() => scrollToSection(item.toLowerCase())} className="text-sm font-manrope tracking-wide text-white hover:text-gold transition-colors underline-animation">
              {item}
            </button>
          ))}
        </nav>
        <div className="hidden lg:flex items-center gap-4">
          <a href={`tel:+91${CONTACT_PHONE}`} className="flex items-center gap-2 text-white hover:text-gold transition-all duration-300 hover:scale-105">
            <Phone size={16} />
            <span className="text-sm">+91 {CONTACT_PHONE}</span>
          </a>
          <button onClick={onBookNow} className="bg-gold text-white px-6 py-3 text-xs uppercase tracking-widest font-semibold hover:bg-gold/90 transition-all duration-300 hover:scale-105" data-testid="book-now-btn">
            Book Now
          </button>
        </div>
        <button className="lg:hidden text-white p-2" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} data-testid="mobile-menu-toggle">
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>
      {isMobileMenuOpen && (
        <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="lg:hidden bg-navy/98 backdrop-blur-lg">
          <nav className="flex flex-col px-6 py-6 gap-4">
            {["About", "Rooms", "Amenities", "Gallery", "Contact"].map((item) => (
              <button key={item} onClick={() => scrollToSection(item.toLowerCase())} className="text-base font-manrope tracking-wide py-2 border-b border-white/10 text-white text-left">
                {item}
              </button>
            ))}
            <button onClick={() => { setIsMobileMenuOpen(false); onBookNow(); }} className="mt-4 bg-gold text-white px-6 py-4 text-sm uppercase tracking-widest font-semibold" data-testid="mobile-book-now-btn">
              Book Your Stay
            </button>
          </nav>
        </motion.div>
      )}
    </header>
  );
};

// WhatsApp Float Button
const WhatsAppFloat = () => (
  <motion.a
    href={`https://wa.me/${WHATSAPP_NUMBER}?text=Hi, I'm interested in Silver Stone Park Resort`}
    target="_blank"
    rel="noopener noreferrer"
    className="fixed bottom-6 right-6 z-50 bg-green-500 text-white p-4 rounded-full shadow-lg hover:bg-green-600 transition-all duration-300"
    initial={{ scale: 0, opacity: 0 }}
    animate={{ scale: 1, opacity: 1 }}
    transition={{ delay: 1, type: "spring", stiffness: 200 }}
    whileHover={{ scale: 1.1 }}
    data-testid="whatsapp-float-btn"
  >
    <MessageCircle size={28} />
    <span className="absolute -top-1 -right-1 bg-gold text-white text-xs px-2 py-1 rounded-full">Chat</span>
  </motion.a>
);

// Main Landing Page
function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [formData, setFormData] = useState({ name: "", phone: "", event_type: "Wedding", event_date: "", message: "" });

  const features = [
    { icon: Award, title: "Iconic Architecture", desc: "Signature blue design on NH-44" },
    { icon: Sparkles, title: "Luxury Rooms", desc: "Premium suites with modern amenities" },
    { icon: UsersIcon, title: "Grand Events", desc: "Weddings & corporate celebrations" },
  ];

  const amenities = [
    { icon: Waves, title: "Swimming Pools", desc: "Olympic-size & leisure pools" },
    { icon: Utensils, title: "Fine Dining", desc: "Multi-cuisine restaurant" },
    { icon: Car, title: "Free Parking", desc: "Valet & self-parking available" },
    { icon: Wifi, title: "High-Speed WiFi", desc: "Complimentary throughout" },
  ];

  const testimonials = [
    { name: "Priya Sharma", role: "Wedding Guest", text: "Our destination wedding was absolutely magical. The staff went above and beyond!", rating: 5 },
    { name: "Rajesh Kumar", role: "Corporate Client", text: "Perfect venue for our conference. World-class facilities and impeccable service.", rating: 5 },
    { name: "Anita Deshmukh", role: "Family Vacation", text: "The swimming pools are amazing! Kids loved it. Truly a luxury experience.", rating: 5 },
  ];

  const galleryImages = [IMAGES.hero, IMAGES.aerial, IMAGES.pool, IMAGES.room1, IMAGES.room2, IMAGES.wedding];

  // Send enquiry via WhatsApp
  const handleEnquiry = (e) => {
    e.preventDefault();
    const message = `Hi, I'm interested in Silver Stone Park Resort.

*Name:* ${formData.name}
*Phone:* ${formData.phone}
*Event Type:* ${formData.event_type}
*Event Date:* ${formData.event_date || 'Not specified'}
*Message:* ${formData.message || 'N/A'}`;

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");
    toast.success("Redirecting to WhatsApp...");
    setFormData({ name: "", phone: "", event_type: "Wedding", event_date: "", message: "" });
  };

  return (
    <div className="App">
      <Toaster position="top-right" richColors />
      <Header onBookNow={() => setIsBookingOpen(true)} />
      <WhatsAppFloat />

      {/* Hero Section */}
      <section className="relative h-screen min-h-[700px]" data-testid="hero-section">
        <div className="absolute inset-0">
          <img src={IMAGES.hero} alt="Silver Stone Park Resort" className="w-full h-full object-cover" />
          <div className="absolute inset-0 hero-overlay" />
        </div>
        <div className="relative h-full flex flex-col items-center justify-center text-center px-6">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}>
            <p className="text-gold text-sm md:text-base tracking-[0.4em] uppercase mb-4 font-cormorant">Welcome to</p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl text-white font-playfair font-semibold mb-4 leading-tight">
              Nagpur's Most Iconic<br /><span className="text-gold">Luxury Resort</span>
            </h1>
            <p className="text-white/80 text-base md:text-lg font-light mb-8 max-w-xl mx-auto">Luxury Stays · Destination Weddings · Corporate Offsites</p>
            <div className="flex items-center justify-center gap-2 mb-10">
              <div className="flex">{[1, 2, 3, 4, 5].map((star) => <Star key={star} className="w-5 h-5 fill-gold text-gold" />)}</div>
              <span className="text-white font-semibold">4.8</span>
              <span className="text-white/60">Rating</span>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button onClick={() => setIsBookingOpen(true)} className="bg-gold text-white px-10 py-4 text-xs uppercase tracking-widest font-semibold hover:bg-gold/90 transition-all duration-300 hover:scale-105" data-testid="hero-book-stay-btn">
                Book Your Stay
              </button>
              <button onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })} className="bg-transparent border-2 border-white text-white px-10 py-4 text-xs uppercase tracking-widest font-semibold hover:bg-white hover:text-navy transition-all duration-300" data-testid="hero-plan-event-btn">
                Plan Your Event
              </button>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.6 }} className="absolute bottom-10 left-1/2 -translate-x-1/2 flex items-center gap-2 text-white/70 text-sm">
            <MapPin size={16} className="text-gold" />
            <span>NH-44, Nagpur, Maharashtra</span>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-secondary" data-testid="about-section">
        <div className="max-w-7xl mx-auto px-6">
          <AnimatedSection className="text-center mb-16">
            <p className="text-gold text-xs tracking-[0.3em] uppercase mb-3 font-cormorant">Why Choose Us</p>
            <h2 className="text-3xl md:text-4xl font-playfair text-navy">An Experience Like No Other</h2>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <AnimatedSection key={feature.title} delay={index * 0.15}>
                <motion.div whileHover={{ y: -10, scale: 1.02 }} className="text-center p-8 bg-white shadow-lg hover:shadow-2xl transition-shadow duration-300">
                  <motion.div className="w-16 h-16 mx-auto mb-6 border border-gold flex items-center justify-center" whileHover={{ rotate: 360 }} transition={{ duration: 0.6 }}>
                    <feature.icon className="text-gold" size={28} />
                  </motion.div>
                  <h3 className="text-xl font-playfair text-navy mb-3">{feature.title}</h3>
                  <p className="text-gray-600 text-sm">{feature.desc}</p>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Rooms Section */}
      <section id="rooms" className="py-24 bg-navy" data-testid="rooms-section">
        <div className="max-w-7xl mx-auto px-6">
          <AnimatedSection className="text-center mb-16">
            <p className="text-gold text-xs tracking-[0.3em] uppercase mb-3 font-cormorant">Accommodations</p>
            <h2 className="text-3xl md:text-4xl font-playfair text-white">Luxury Rooms & Suites</h2>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[{ img: IMAGES.room1, title: "Premium Suite", desc: "Marble flooring · Modern amenities · City view" }, { img: IMAGES.room2, title: "Executive Lounge", desc: "Living area · Business amenities · Premium comfort" }].map((room, index) => (
              <AnimatedSection key={room.title} delay={index * 0.15}>
                <motion.div className="group relative overflow-hidden" whileHover={{ y: -8 }}>
                  <img src={room.img} alt={room.title} className="w-full h-[400px] object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/80 to-transparent" />
                  <div className="absolute bottom-0 left-0 p-8">
                    <h3 className="text-2xl font-playfair text-white mb-2">{room.title}</h3>
                    <p className="text-white/70 text-sm mb-4">{room.desc}</p>
                    <button onClick={() => setIsBookingOpen(true)} className="text-gold text-xs uppercase tracking-wider hover:text-white transition-colors">Book Now →</button>
                  </div>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Amenities Section */}
      <section id="amenities" className="py-24" data-testid="amenities-section">
        <div className="max-w-7xl mx-auto px-6">
          <AnimatedSection className="text-center mb-16">
            <p className="text-gold text-xs tracking-[0.3em] uppercase mb-3 font-cormorant">Facilities</p>
            <h2 className="text-3xl md:text-4xl font-playfair text-navy">World-Class Amenities</h2>
          </AnimatedSection>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection>
              <img src={IMAGES.pool} alt="Swimming Pool" className="w-full h-[400px] object-cover shadow-2xl" />
            </AnimatedSection>
            <AnimatedSection delay={0.2}>
              <div className="grid grid-cols-2 gap-6">
                {amenities.map((amenity) => (
                  <motion.div key={amenity.title} whileHover={{ scale: 1.05 }} className="p-6 border border-gray-200 hover:border-gold transition-colors">
                    <amenity.icon className="w-8 h-8 text-gold mb-4" />
                    <h3 className="font-playfair text-navy text-lg mb-1">{amenity.title}</h3>
                    <p className="text-gray-600 text-sm">{amenity.desc}</p>
                  </motion.div>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-24 bg-secondary" data-testid="gallery-section">
        <div className="max-w-7xl mx-auto px-6">
          <AnimatedSection className="text-center mb-16">
            <p className="text-gold text-xs tracking-[0.3em] uppercase mb-3 font-cormorant">Visual Tour</p>
            <h2 className="text-3xl md:text-4xl font-playfair text-navy">Gallery</h2>
          </AnimatedSection>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {galleryImages.map((img, index) => (
              <AnimatedSection key={index} delay={index * 0.1}>
                <motion.div className="relative overflow-hidden aspect-square group" whileHover={{ scale: 1.02 }}>
                  <img src={img} alt={`Gallery ${index + 1}`} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-navy/0 group-hover:bg-navy/40 transition-all duration-300" />
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24" data-testid="testimonials-section">
        <div className="max-w-7xl mx-auto px-6">
          <AnimatedSection className="text-center mb-16">
            <p className="text-gold text-xs tracking-[0.3em] uppercase mb-3 font-cormorant">Guest Reviews</p>
            <h2 className="text-3xl md:text-4xl font-playfair text-navy">What Our Guests Say</h2>
          </AnimatedSection>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <AnimatedSection key={testimonial.name} delay={index * 0.15}>
                <motion.div whileHover={{ y: -8 }} className="bg-white p-8 shadow-lg hover:shadow-2xl transition-all duration-300">
                  <div className="flex mb-4">{[...Array(testimonial.rating)].map((_, i) => <Star key={i} className="w-4 h-4 fill-gold text-gold" />)}</div>
                  <p className="text-gray-600 italic mb-6 leading-relaxed">"{testimonial.text}"</p>
                  <p className="font-semibold text-navy">{testimonial.name}</p>
                  <p className="text-sm text-gray-500">{testimonial.role}</p>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-navy" data-testid="contact-section">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <AnimatedSection>
              <p className="text-gold text-xs tracking-[0.3em] uppercase mb-3 font-cormorant">Get in Touch</p>
              <h2 className="text-3xl md:text-4xl font-playfair text-white mb-8">Plan Your Event</h2>
              <form onSubmit={handleEnquiry} className="space-y-6" data-testid="enquiry-form">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <input type="text" placeholder="Your Name *" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="bg-white/10 border border-white/20 text-white px-4 py-3 placeholder-white/50 focus:border-gold focus:outline-none" data-testid="enquiry-name-input" />
                  <input type="tel" placeholder="Phone Number *" required value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} className="bg-white/10 border border-white/20 text-white px-4 py-3 placeholder-white/50 focus:border-gold focus:outline-none" data-testid="enquiry-phone-input" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <select value={formData.event_type} onChange={(e) => setFormData({ ...formData, event_type: e.target.value })} className="bg-white/10 border border-white/20 text-white px-4 py-3 focus:border-gold focus:outline-none" data-testid="enquiry-event-select">
                    <option value="Wedding" className="text-navy">Wedding</option>
                    <option value="Corporate Event" className="text-navy">Corporate Event</option>
                    <option value="Birthday" className="text-navy">Birthday</option>
                    <option value="Stay Booking" className="text-navy">Stay Booking</option>
                    <option value="Other" className="text-navy">Other</option>
                  </select>
                  <input type="date" value={formData.event_date} onChange={(e) => setFormData({ ...formData, event_date: e.target.value })} className="bg-white/10 border border-white/20 text-white px-4 py-3 focus:border-gold focus:outline-none" data-testid="enquiry-date-input" />
                </div>
                <textarea rows={4} placeholder="Tell us about your event..." value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} className="w-full bg-white/10 border border-white/20 text-white px-4 py-3 placeholder-white/50 focus:border-gold focus:outline-none resize-none" data-testid="enquiry-message-textarea" />
                <button type="submit" className="bg-gold text-white px-10 py-4 text-xs uppercase tracking-widest font-semibold hover:bg-gold/90 transition-all flex items-center gap-3" data-testid="enquiry-submit-btn">
                  <MessageCircle size={18} />
                  Send via WhatsApp
                </button>
              </form>
            </AnimatedSection>
            <AnimatedSection delay={0.2} className="text-white">
              <div className="mb-8">
                <h3 className="text-xl font-playfair mb-4">Contact Information</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-4"><MapPin className="text-gold" size={20} /><span>NH-44, Madurai To Tirunelveli Highway, Nagpur, Maharashtra 441108</span></div>
                  <div className="flex items-center gap-4"><Phone className="text-gold" size={20} /><a href={`tel:+91${CONTACT_PHONE}`} className="hover:text-gold transition-colors">+91 {CONTACT_PHONE}</a></div>
                  <div className="flex items-center gap-4"><MessageCircle className="text-gold" size={20} /><a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer" className="hover:text-green-400 transition-colors">WhatsApp Enquiry</a></div>
                  <div className="flex items-center gap-4"><Mail className="text-gold" size={20} /><a href="mailto:info@silverstonepark.com" className="hover:text-gold transition-colors">info@silverstonepark.com</a></div>
                </div>
              </div>
              <div className="aspect-video bg-gray-800 rounded overflow-hidden">
                <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3721.5!2d79.0461!3d21.0958!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bd4bf85a7f3f3f7%3A0x8e7a8e7a8e7a8e7a!2sSilver%20Stone%20Park%20Resort!5e0!3m2!1sen!2sin!4v1706000000000!5m2!1sen!2sin" width="100%" height="100%" style={{ border: 0 }} allowFullScreen="" loading="lazy" title="Silver Stone Park Resort Location" />
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-navy border-t border-white/10 py-8" data-testid="footer">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-white text-center md:text-left">
            <h3 className="text-xl font-playfair">Silver Stone Park Resort</h3>
            <p className="text-white/60 text-sm">Nagpur's Most Iconic Luxury Resort</p>
          </div>
          <div className="flex items-center gap-2">
            {[1, 2, 3, 4, 5].map((star) => <Star key={star} className="w-4 h-4 fill-gold text-gold" />)}
            <span className="text-white ml-2">4.8 Rating</span>
          </div>
          <p className="text-white/40 text-sm">© 2025 Silver Stone Park Resort</p>
        </div>
      </footer>

      <BookingModal isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />
    </div>
  );
}

export default App;
