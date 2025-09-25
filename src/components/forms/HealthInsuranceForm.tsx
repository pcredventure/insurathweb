'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Label } from '@/components/ui/Label';
import { Select } from '@/components/ui/Select';
import { Textarea } from '@/components/ui/Textarea';
import { CheckCircle, Heart, Users, Calendar } from 'lucide-react';

export function HealthInsuranceForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    age: '',
    gender: '',
    city: '',
    familyMembers: '',
    existingHealthInsurance: '',
    preExistingConditions: '',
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
    console.log('Health Insurance Form Submitted:', formData);
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        age: '',
        gender: '',
        city: '',
        familyMembers: '',
        existingHealthInsurance: '',
        preExistingConditions: '',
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
        <p className="text-gray-700">Your health insurance consultation request has been received. We will contact you shortly.</p>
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
          <Heart className="w-5 h-5 text-primary-600" />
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
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
          <div>
            <Label htmlFor="gender">Gender *</Label>
            <Select
              id="gender"
              value={formData.gender}
              onChange={(e) => handleSelectChange('gender', e.target.value)}
              options={[
                { value: '', label: 'Select Gender' },
                { value: 'male', label: 'Male' },
                { value: 'female', label: 'Female' },
                { value: 'other', label: 'Other' }
              ]}
              required
            />
          </div>
        </div>
      </div>

      {/* Health Information */}
      <div className="space-y-4">
        <div className="flex items-center space-x-2 mb-4">
          <Users className="w-5 h-5 text-primary-600" />
          <h4 className="text-lg font-semibold text-gray-900">Health Information</h4>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="city">City *</Label>
            <Input 
              id="city" 
              type="text" 
              placeholder="Mumbai, Delhi, Bangalore" 
              value={formData.city} 
              onChange={handleChange} 
              required 
            />
          </div>
          <div>
            <Label htmlFor="familyMembers">Family Members to Cover</Label>
            <Select
              id="familyMembers"
              value={formData.familyMembers}
              onChange={(e) => handleSelectChange('familyMembers', e.target.value)}
              options={[
                { value: '', label: 'Select Family Size' },
                { value: 'individual', label: 'Individual' },
                { value: 'couple', label: 'Couple' },
                { value: 'family-3', label: 'Family (3 members)' },
                { value: 'family-4', label: 'Family (4 members)' },
                { value: 'family-5+', label: 'Family (5+ members)' }
              ]}
            />
          </div>
        </div>
        <div>
          <Label htmlFor="existingHealthInsurance">Existing Health Insurance</Label>
          <Select
            id="existingHealthInsurance"
            value={formData.existingHealthInsurance}
            onChange={(e) => handleSelectChange('existingHealthInsurance', e.target.value)}
            options={[
              { value: '', label: 'Select Status' },
              { value: 'none', label: 'No existing insurance' },
              { value: 'individual', label: 'Individual policy' },
              { value: 'family', label: 'Family floater' },
              { value: 'corporate', label: 'Corporate policy' }
            ]}
          />
        </div>
        <div>
          <Label htmlFor="preExistingConditions">Pre-existing Conditions (if any)</Label>
          <Textarea 
            id="preExistingConditions" 
            placeholder="e.g., Diabetes, Hypertension, Heart condition" 
            value={formData.preExistingConditions} 
            onChange={handleChange} 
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
            placeholder="Tell us more about your health insurance needs..." 
            value={formData.message} 
            onChange={handleChange} 
          />
        </div>
      </div>

      <Button type="submit" className="w-full">
        Get Health Insurance Consultation
      </Button>
    </motion.form>
  );
}
