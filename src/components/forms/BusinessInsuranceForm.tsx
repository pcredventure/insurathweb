'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Label } from '@/components/ui/Label';
import { Select } from '@/components/ui/Select';
import { Textarea } from '@/components/ui/Textarea';
import { CheckCircle, Building, Users, DollarSign, Shield } from 'lucide-react';

export function BusinessInsuranceForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    companyName: '',
    businessType: '',
    annualRevenue: '',
    employees: '',
    existingInsurance: '',
    coverageNeeds: '',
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
    console.log('Business Insurance Form Submitted:', formData);
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        companyName: '',
        businessType: '',
        annualRevenue: '',
        employees: '',
        existingInsurance: '',
        coverageNeeds: '',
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
        <p className="text-gray-700">Your business insurance consultation request has been received. We will contact you shortly.</p>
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
          <h4 className="text-lg font-semibold text-gray-900">Contact Information</h4>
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
      </div>

      {/* Business Information */}
      <div className="space-y-4">
        <div className="flex items-center space-x-2 mb-4">
          <Building className="w-5 h-5 text-primary-600" />
          <h4 className="text-lg font-semibold text-gray-900">Business Information</h4>
        </div>
        <div>
          <Label htmlFor="companyName">Company Name *</Label>
          <Input 
            id="companyName" 
            type="text" 
            placeholder="Your Company Name" 
            value={formData.companyName} 
            onChange={handleChange} 
            required 
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="businessType">Business Type *</Label>
            <Select
              id="businessType"
              value={formData.businessType}
              onChange={(e) => handleSelectChange('businessType', e.target.value)}
              options={[
                { value: '', label: 'Select Business Type' },
                { value: 'manufacturing', label: 'Manufacturing' },
                { value: 'retail', label: 'Retail/Commerce' },
                { value: 'services', label: 'Services' },
                { value: 'technology', label: 'Technology/IT' },
                { value: 'healthcare', label: 'Healthcare' },
                { value: 'construction', label: 'Construction' },
                { value: 'consulting', label: 'Consulting' },
                { value: 'other', label: 'Other' }
              ]}
              required
            />
          </div>
          <div>
            <Label htmlFor="annualRevenue">Annual Revenue</Label>
            <Select
              id="annualRevenue"
              value={formData.annualRevenue}
              onChange={(e) => handleSelectChange('annualRevenue', e.target.value)}
              options={[
                { value: '', label: 'Select Revenue Range' },
                { value: '0-10L', label: '₹0 - ₹10 Lakhs' },
                { value: '10L-50L', label: '₹10 - ₹50 Lakhs' },
                { value: '50L-1C', label: '₹50 Lakhs - ₹1 Crore' },
                { value: '1C-5C', label: '₹1 - ₹5 Crores' },
                { value: '5C+', label: '₹5 Crores+' }
              ]}
            />
          </div>
        </div>
        <div>
          <Label htmlFor="employees">Number of Employees</Label>
          <Select
            id="employees"
            value={formData.employees}
            onChange={(e) => handleSelectChange('employees', e.target.value)}
            options={[
              { value: '', label: 'Select Employee Count' },
              { value: '1-10', label: '1-10 Employees' },
              { value: '11-50', label: '11-50 Employees' },
              { value: '51-200', label: '51-200 Employees' },
              { value: '200+', label: '200+ Employees' }
            ]}
          />
        </div>
      </div>

      {/* Insurance Information */}
      <div className="space-y-4">
        <div className="flex items-center space-x-2 mb-4">
          <Shield className="w-5 h-5 text-primary-600" />
          <h4 className="text-lg font-semibold text-gray-900">Insurance Information</h4>
        </div>
        <div>
          <Label htmlFor="existingInsurance">Existing Business Insurance</Label>
          <Select
            id="existingInsurance"
            value={formData.existingInsurance}
            onChange={(e) => handleSelectChange('existingInsurance', e.target.value)}
            options={[
              { value: '', label: 'Select Status' },
              { value: 'none', label: 'No existing insurance' },
              { value: 'general-liability', label: 'General Liability' },
              { value: 'professional-liability', label: 'Professional Liability' },
              { value: 'property', label: 'Property Insurance' },
              { value: 'cyber', label: 'Cyber Insurance' },
              { value: 'multiple', label: 'Multiple Policies' }
            ]}
          />
        </div>
        <div>
          <Label htmlFor="coverageNeeds">Coverage Needs</Label>
          <Textarea 
            id="coverageNeeds" 
            placeholder="e.g., Professional liability, Property damage, Cyber security, Employee benefits" 
            value={formData.coverageNeeds} 
            onChange={handleChange} 
          />
        </div>
      </div>

      {/* Additional Information */}
      <div className="space-y-4">
        <div className="flex items-center space-x-2 mb-4">
          <DollarSign className="w-5 h-5 text-primary-600" />
          <h4 className="text-lg font-semibold text-gray-900">Additional Information</h4>
        </div>
        <div>
          <Label htmlFor="message">Your Message (Optional)</Label>
          <Textarea 
            id="message" 
            placeholder="Tell us more about your business insurance needs..." 
            value={formData.message} 
            onChange={handleChange} 
          />
        </div>
      </div>

      <Button type="submit" className="w-full">
        Get Business Insurance Consultation
      </Button>
    </motion.form>
  );
}
