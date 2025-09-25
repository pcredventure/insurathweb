'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Label } from '@/components/ui/Label';
import { Select } from '@/components/ui/Select';
import { Textarea } from '@/components/ui/Textarea';
import { CheckCircle, Plane, MapPin, Calendar, Users } from 'lucide-react';

export function TravelInsuranceForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    age: '',
    destination: '',
    tripType: '',
    travelDates: '',
    travelers: '',
    existingTravelInsurance: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSelectChange = (id: string, value: string) => {
    setFormData({ ...formData, [id]: value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Travel Insurance Form Submitted:', formData);
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        age: '',
        destination: '',
        tripType: '',
        travelDates: '',
        travelers: '',
        existingTravelInsurance: '',
        message: ''
      });
    }, 5000);
  };

  if (isSubmitted) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center p-8 bg-green-50 rounded-lg"
      >
        <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
        <h3 className="text-2xl font-bold text-gray-900 mb-2">Thank You!</h3>
        <p className="text-gray-700">Your travel insurance consultation request has been received. We will contact you shortly.</p>
      </motion.div>
    );
  }

  return (
    <motion.form
      onSubmit={handleSubmit}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      {/* Personal Information */}
      <div className="space-y-4">
        <div className="flex items-center space-x-2 mb-4">
          <Users className="w-5 h-5 text-primary-600" />
          <h4 className="text-lg font-semibold text-gray-900">Personal Information</h4>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="name">Full Name *</Label>
            <Input 
              id="name" 
              type="text" 
              placeholder="John Doe" 
              value={formData.name} 
              onChange={handleChange} 
              required 
            />
          </div>
          <div>
            <Label htmlFor="email">Email *</Label>
            <Input 
              id="email" 
              type="email" 
              placeholder="john.doe@example.com" 
              value={formData.email} 
              onChange={handleChange} 
              required 
            />
          </div>
        </div>
        <div>
          <Label htmlFor="phone">Phone Number *</Label>
          <Input 
            id="phone" 
            type="tel" 
            placeholder="+91 98765 43210" 
            value={formData.phone} 
            onChange={handleChange} 
            required 
          />
        </div>
        <div>
          <Label htmlFor="age">Age *</Label>
          <Input 
            id="age" 
            type="number" 
            placeholder="30" 
            value={formData.age} 
            onChange={handleChange} 
            required 
          />
        </div>
      </div>

      {/* Travel Information */}
      <div className="space-y-4">
        <div className="flex items-center space-x-2 mb-4">
          <Plane className="w-5 h-5 text-primary-600" />
          <h4 className="text-lg font-semibold text-gray-900">Travel Information</h4>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="destination">Destination *</Label>
            <Input 
              id="destination" 
              type="text" 
              placeholder="e.g., USA, Europe, Singapore" 
              value={formData.destination} 
              onChange={handleChange} 
              required 
            />
          </div>
          <div>
            <Label htmlFor="tripType">Trip Type *</Label>
            <Select
              id="tripType"
              value={formData.tripType}
              onChange={(e) => handleSelectChange('tripType', e.target.value)}
              options={[
                { value: '', label: 'Select Trip Type' },
                { value: 'leisure', label: 'Leisure/Vacation' },
                { value: 'business', label: 'Business' },
                { value: 'study', label: 'Study' },
                { value: 'medical', label: 'Medical' },
                { value: 'adventure', label: 'Adventure Sports' }
              ]}
              required
            />
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="travelDates">Travel Dates *</Label>
            <Input 
              id="travelDates" 
              type="text" 
              placeholder="e.g., Dec 15-25, 2024" 
              value={formData.travelDates} 
              onChange={handleChange} 
              required 
            />
          </div>
          <div>
            <Label htmlFor="travelers">Number of Travelers</Label>
            <Select
              id="travelers"
              value={formData.travelers}
              onChange={(e) => handleSelectChange('travelers', e.target.value)}
              options={[
                { value: '', label: 'Select Travelers' },
                { value: '1', label: '1 Person' },
                { value: '2', label: '2 People' },
                { value: '3-4', label: '3-4 People' },
                { value: '5+', label: '5+ People' }
              ]}
            />
          </div>
        </div>
        <div>
          <Label htmlFor="existingTravelInsurance">Existing Travel Insurance</Label>
          <Select
            id="existingTravelInsurance"
            value={formData.existingTravelInsurance}
            onChange={(e) => handleSelectChange('existingTravelInsurance', e.target.value)}
            options={[
              { value: '', label: 'Select Status' },
              { value: 'none', label: 'No existing insurance' },
              { value: 'credit-card', label: 'Credit card coverage' },
              { value: 'corporate', label: 'Corporate policy' },
              { value: 'other', label: 'Other policy' }
            ]}
          />
        </div>
      </div>

      {/* Additional Information */}
      <div className="space-y-4">
        <div className="flex items-center space-x-2 mb-4">
          <Calendar className="w-5 h-5 text-primary-600" />
          <h4 className="text-lg font-semibold text-gray-900">Additional Information</h4>
        </div>
        <div>
          <Label htmlFor="message">Your Message (Optional)</Label>
          <Textarea 
            id="message" 
            placeholder="Tell us more about your travel plans..." 
            value={formData.message} 
            onChange={handleChange} 
          />
        </div>
      </div>

      <Button type="submit" className="w-full">
        Get Travel Insurance Consultation
      </Button>
    </motion.form>
  );
}
