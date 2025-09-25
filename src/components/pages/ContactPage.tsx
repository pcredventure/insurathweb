'use client';

import React, { useState, useRef } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Card, CardContent, CardHeader } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { Select } from '@/components/ui/Select';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  MessageCircle,
  Send,
  CheckCircle,
  Shield,
  Users,
  Globe,
  ChevronDown,
  ChevronUp,
  HelpCircle,
  Star,
  Award,
  Navigation
} from 'lucide-react';
import { contactInfo } from '@/data/contact';
import { generateWhatsAppLink, generateCallLink } from '@/lib/utils';

export function ContactPage() {
  const { ref, isInView } = useScrollAnimation();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [expandedFAQ, setExpandedFAQ] = useState<number | null>(null);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    insuranceType: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const insuranceTypes = [
    { value: 'health', label: 'Health Insurance' },
    { value: 'life', label: 'Life Insurance' },
    { value: 'car', label: 'Car Insurance' },
    { value: 'bike', label: 'Bike Insurance' },
    { value: 'travel', label: 'Travel Insurance' },
    { value: 'business', label: 'Business Insurance' },
    { value: 'general', label: 'General Inquiry' }
  ];

  const subjects = [
    { value: 'quote', label: 'Get a Quote' },
    { value: 'claim', label: 'Claim Support' },
    { value: 'renewal', label: 'Policy Renewal' },
    { value: 'complaint', label: 'Complaint' },
    { value: 'feedback', label: 'Feedback' },
    { value: 'other', label: 'Other' }
  ];

  const contactMethods = [
    {
      icon: Phone,
      title: 'Call Us',
      description: 'Speak directly with our insurance experts',
      value: contactInfo.phone,
      action: () => window.open(generateCallLink(contactInfo.phone)),
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'from-blue-50 to-cyan-50'
    },
    {
      icon: MessageCircle,
      title: 'WhatsApp',
      description: 'Chat with us on WhatsApp for quick support',
      value: 'WhatsApp Chat',
      action: () => window.open(generateWhatsAppLink(contactInfo.whatsapp, 'Hi, I need help with insurance')),
      color: 'from-green-500 to-emerald-500',
      bgColor: 'from-green-50 to-emerald-50'
    },
    {
      icon: Mail,
      title: 'Email Us',
      description: 'Send us an email and we\'ll respond within 24 hours',
      value: contactInfo.email,
      action: () => window.open(`mailto:${contactInfo.email}`),
      color: 'from-purple-500 to-pink-500',
      bgColor: 'from-purple-50 to-pink-50'
    },
    {
      icon: MapPin,
      title: 'Visit Us',
      description: 'Come visit our office during business hours',
      value: contactInfo.address,
      action: () => window.open('https://maps.google.com/?q=' + encodeURIComponent(contactInfo.address)),
      color: 'from-red-500 to-rose-500',
      bgColor: 'from-red-50 to-rose-50'
    }
  ];

  const faqs = [
    {
      question: "What are your business hours?",
      answer: "We're available Monday to Friday from 9:00 AM to 6:00 PM, and Saturday from 10:00 AM to 4:00 PM. Our customer support team is also available via WhatsApp 24/7 for urgent queries."
    },
    {
      question: "How quickly do you respond to inquiries?",
      answer: "We typically respond to phone calls and WhatsApp messages immediately during business hours. Email inquiries are answered within 24 hours, and we aim to respond to contact form submissions within 2-4 hours."
    },
    {
      question: "Can I get a quote over the phone?",
      answer: "Absolutely! Our insurance experts can provide you with a personalized quote over the phone. Just call us and we'll guide you through the process to find the best coverage for your needs."
    },
    {
      question: "Do you offer home visits for consultations?",
      answer: "Yes, we offer home visits for detailed consultations, especially for complex insurance needs. Please call us to schedule an appointment at your convenience."
    },
    {
      question: "What information should I have ready when contacting you?",
      answer: "For insurance quotes, please have your basic details ready (age, income, family size) and any existing policy information. For claims, have your policy number and claim details ready."
    },
    {
      question: "Is there a charge for consultations?",
      answer: "No, all our consultations and insurance advice are completely free. We believe in providing value upfront to help you make informed decisions about your insurance needs."
    }
  ];

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^[6-9]\d{9}$/.test(formData.phone.replace(/\D/g, ''))) {
      newErrors.phone = 'Please enter a valid 10-digit phone number';
    }

    if (!formData.subject) {
      newErrors.subject = 'Please select a subject';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-50 to-secondary-50">
        <motion.div
          className="max-w-md mx-auto bg-white rounded-3xl shadow-2xl p-8 text-center"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
            <motion.div
            className="w-20 h-20 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <CheckCircle className="w-10 h-10 text-white" />
          </motion.div>
          
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Message Sent Successfully!</h2>
              <p className="text-gray-600 mb-6">
                Thank you for contacting us. We'll get back to you within 24 hours.
              </p>
          
          <motion.button
                onClick={() => setIsSubmitted(false)}
            className="w-full bg-gradient-to-r from-primary-600 to-secondary-500 text-white py-3 px-6 rounded-lg font-semibold hover:from-primary-700 hover:to-secondary-600 transition-all duration-300"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
              >
                Send Another Message
          </motion.button>
            </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-slate-900 via-primary-600 to-secondary-600 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-black/30 via-black/20 to-black/40" />
        <div className="container-custom relative z-10">
          <motion.div
            className="text-center max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-yellow-400 to-orange-400 rounded-full mb-6"
              animate={{ 
                rotate: [0, 5, -5, 0],
                scale: [1, 1.05, 1]
              }}
              transition={{ 
                duration: 3, 
                repeat: Infinity, 
                ease: "easeInOut" 
              }}
            >
              <MessageCircle className="w-10 h-10 text-white" />
            </motion.div>
            
            <motion.h1 
              className="text-5xl md:text-6xl font-bold text-white mb-6 drop-shadow-lg"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Contact Us
            </motion.h1>
            
            <motion.p 
              className="text-xl md:text-2xl text-white/90 mb-8 leading-relaxed drop-shadow-md"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              Get in touch with our 
              <span className="text-yellow-300 font-semibold"> insurance experts</span> for personalized assistance
            </motion.p>
          </motion.div>
        </div>
      </section>


      {/* Contact Form Section - Redesigned */}
      <section className="py-20 bg-white relative overflow-hidden" ref={ref}>
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 25% 25%, #0096C7 2px, transparent 2px), radial-gradient(circle at 75% 75%, #F58220 2px, transparent 2px)',
            backgroundSize: '60px 60px'
          }} />
        </div>

        <div className="container-custom relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            {/* Left Side - Form */}
          <motion.div
              className="bg-gradient-to-br from-white to-gray-50 rounded-3xl p-8 shadow-2xl border border-gray-100"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <motion.div
                className="text-center mb-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <motion.div
                  className="inline-flex items-center space-x-2 bg-gradient-to-r from-primary-600 to-secondary-500 text-white px-6 py-3 rounded-full text-sm font-medium mb-6"
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                >
                  <Send className="w-4 h-4" />
                  <span>Send us a Message</span>
              </motion.div>
                
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Get in Touch</h2>
                <p className="text-gray-600 leading-relaxed">
                    Fill out the form below and we'll get back to you within 24 hours.
                  </p>
              </motion.div>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Full Name *
                    </label>
                      <Input
                      type="text"
                        value={formData.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                      className={`w-full ${errors.name ? 'border-red-500' : 'border-gray-300'}`}
                      placeholder="Enter your full name"
                    />
                    {errors.name && (
                      <p className="text-red-500 text-sm mt-1">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Email Address *
                    </label>
                      <Input
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                      className={`w-full ${errors.email ? 'border-red-500' : 'border-gray-300'}`}
                      placeholder="Enter your email"
                      />
                    {errors.email && (
                      <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                    )}
                  </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Phone Number *
                    </label>
                      <Input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => handleChange('phone', e.target.value)}
                      className={`w-full ${errors.phone ? 'border-red-500' : 'border-gray-300'}`}
                      placeholder="Enter your phone number"
                    />
                    {errors.phone && (
                      <p className="text-red-500 text-sm mt-1">{errors.phone}</p>
                    )}
                    </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Insurance Type
                    </label>
                    <Select
                      value={formData.insuranceType}
                      onChange={(e) => handleChange('insuranceType', e.target.value)}
                      options={insuranceTypes}
                      placeholder="Select insurance type"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Subject *
                  </label>
                  <Select
                    value={formData.subject}
                    onChange={(e) => handleChange('subject', e.target.value)}
                    options={subjects}
                    placeholder="Select a subject"
                    className={errors.subject ? 'border-red-500' : 'border-gray-300'}
                  />
                  {errors.subject && (
                    <p className="text-red-500 text-sm mt-1">{errors.subject}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Message *
                  </label>
                    <Textarea
                      value={formData.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                    className={`w-full h-32 ${errors.message ? 'border-red-500' : 'border-gray-300'}`}
                    placeholder="Tell us how we can help you..."
                  />
                  {errors.message && (
                    <p className="text-red-500 text-sm mt-1">{errors.message}</p>
                  )}
                </div>

                <motion.button
                  type="submit"
                  className="w-full bg-gradient-to-r from-primary-600 to-secondary-500 text-white py-4 px-8 rounded-xl font-bold text-lg hover:from-primary-700 hover:to-secondary-600 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="flex items-center justify-center space-x-2">
                    <Send className="w-5 h-5" />
                    <span>Send Message</span>
                  </div>
                </motion.button>
                  </form>
            </motion.div>

            {/* Right Side - Contact Information */}
            <motion.div
              className="space-y-8"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              {/* Address Card */}
              <motion.div
                className="group bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-primary-200 relative overflow-hidden"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                whileHover={{ y: -5 }}
              >
                {/* Animated Background */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-primary-50 to-secondary-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  initial={{ scale: 0 }}
                  whileHover={{ scale: 1 }}
                  transition={{ duration: 0.3 }}
                />
                
                <div className="relative z-10">
                  <div className="flex items-start space-x-4">
                    <motion.div
                      className="w-14 h-14 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300"
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <MapPin className="w-7 h-7 text-white" />
                    </motion.div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary-600 transition-colors duration-300">
                        Our Office Address
                      </h3>
                      <p className="text-gray-600 leading-relaxed mb-4">
                        {contactInfo.address}
                      </p>
                      <motion.a
                        href={`https://maps.google.com/?q=${encodeURIComponent(contactInfo.address)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center space-x-2 text-primary-600 hover:text-primary-700 font-semibold transition-colors duration-300"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Navigation className="w-4 h-4" />
                        <span>Get Directions</span>
                      </motion.a>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Contact Details Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <motion.div
                  className="group bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-primary-200"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                  whileHover={{ y: -3 }}
                >
                  <div className="flex items-center space-x-3 mb-4">
                    <motion.div
                      className="w-10 h-10 bg-gradient-to-r from-green-500 to-emerald-500 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300"
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <Phone className="w-5 h-5 text-white" />
                    </motion.div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Phone</h4>
                      <p className="text-sm text-gray-600">Call us directly</p>
                    </div>
                  </div>
                      <a 
                        href={generateCallLink(contactInfo.phone)}
                    className="text-primary-600 hover:text-primary-700 font-medium transition-colors duration-300"
                      >
                        {contactInfo.phone}
                      </a>
                </motion.div>

                <motion.div
                  className="group bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-primary-200"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.8 }}
                  whileHover={{ y: -3 }}
                >
                  <div className="flex items-center space-x-3 mb-4">
                    <motion.div
                      className="w-10 h-10 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300"
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <Mail className="w-5 h-5 text-white" />
                    </motion.div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Email</h4>
                      <p className="text-sm text-gray-600">Send us a message</p>
                    </div>
                  </div>
                  <a
                    href={`mailto:${contactInfo.email}`}
                    className="text-primary-600 hover:text-primary-700 font-medium transition-colors duration-300"
                  >
                    {contactInfo.email}
                  </a>
                </motion.div>

                <motion.div
                  className="group bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-primary-200"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 1.0 }}
                  whileHover={{ y: -3 }}
                >
                  <div className="flex items-center space-x-3 mb-4">
                    <motion.div
                      className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300"
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <Clock className="w-5 h-5 text-white" />
                    </motion.div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Hours</h4>
                      <p className="text-sm text-gray-600">Mon-Fri: 9AM-6PM</p>
                    </div>
                  </div>
                  <p className="text-gray-600 text-sm">Sat: 10AM-4PM</p>
                </motion.div>

                <motion.div
                  className="group bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-primary-200"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 1.2 }}
                  whileHover={{ y: -3 }}
                >
                  <div className="flex items-center space-x-3 mb-4">
                    <motion.div
                      className="w-10 h-10 bg-gradient-to-r from-green-500 to-emerald-500 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300"
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <Phone className="w-5 h-5 text-white" />
                    </motion.div>
                    <div>
                      <h4 className="font-semibold text-gray-900">WhatsApp</h4>
                      <p className="text-sm text-gray-600">24/7 Support</p>
                    </div>
                  </div>
                      <a 
                        href={generateWhatsAppLink(contactInfo.whatsapp, 'Hi, I need help with insurance')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary-600 hover:text-primary-700 font-medium transition-colors duration-300"
                  >
                    Chat Now
                  </a>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>



      {/* Google Maps Section */}
      <section className="py-20 bg-gradient-to-br from-slate-50 via-white to-blue-50 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 25% 25%, #0096C7 2px, transparent 2px), radial-gradient(circle at 75% 75%, #F58220 2px, transparent 2px)',
            backgroundSize: '60px 60px'
          }} />
        </div>

        <div className="container-custom relative z-10">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              className="inline-flex items-center space-x-2 bg-gradient-to-r from-primary-600 to-secondary-500 text-white px-6 py-3 rounded-full text-sm font-medium mb-6"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <MapPin className="w-4 h-4" />
              <span>Visit Us</span>
            </motion.div>
            
            <motion.h2 
              className="text-4xl md:text-5xl font-bold text-gray-900 mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              Find Us Here
            </motion.h2>
            <motion.p 
              className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              Visit our office in Mumbai for personalized insurance consultations and expert guidance.
            </motion.p>
          </motion.div>

          {/* Google Maps - Centered */}
          <motion.div
            className="max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div className="relative bg-white rounded-3xl p-6 shadow-2xl border border-gray-100 overflow-hidden">
              {/* Map Container */}
              <div className="relative w-full h-96 rounded-2xl overflow-hidden">
                <iframe
                  src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3771.123456789!2d72.8765!3d19.1234!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTnCsDA3JzI0LjIiTiA3MsKwNTInMzUuNCJF!5e0!3m2!1sen!2sin!4v1234567890123!5m2!1sen!2sin&q=${encodeURIComponent(contactInfo.address)}`}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="rounded-2xl"
                />
              </div>
              
              {/* Overlay with Address */}
              <motion.div
                className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-sm rounded-xl p-4 shadow-lg border border-gray-200"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
              >
                <div className="flex items-center space-x-3">
                  <MapPin className="w-5 h-5 text-primary-600 flex-shrink-0" />
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-gray-900">Insurath Office</p>
                    <p className="text-xs text-gray-600 leading-tight">
                      {contactInfo.address}
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
