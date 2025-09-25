'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Label } from '@/components/ui/Label';
import { Select } from '@/components/ui/Select';
import { Textarea } from '@/components/ui/Textarea';
import { CheckCircle, User, Phone, Mail, Calendar, DollarSign, Heart } from 'lucide-react';

interface LifeInsuranceFormData {
  name: string;
  email: string;
  phone: string;
  age: string;
  gender: string;
  occupation: string;
  annualIncome: string;
  existingInsurance: string;
  healthStatus: string;
  smokingStatus: string;
  familyHistory: string;
  coverageAmount: string;
  policyTerm: string;
  premiumBudget: string;
  beneficiaries: string;
  message: string;
}

interface LifeInsuranceFormProps {
  onSubmit: (data: LifeInsuranceFormData) => void;
}

export function LifeInsuranceForm({ onSubmit }: LifeInsuranceFormProps) {
  const [formData, setFormData] = useState<LifeInsuranceFormData>({
    name: '',
    email: '',
    phone: '',
    age: '',
    gender: '',
    occupation: '',
    annualIncome: '',
    existingInsurance: '',
    healthStatus: '',
    smokingStatus: '',
    familyHistory: '',
    coverageAmount: '',
    policyTerm: '',
    premiumBudget: '',
    beneficiaries: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      await onSubmit(formData);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (field: keyof LifeInsuranceFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="bg-white rounded-2xl shadow-2xl p-8 relative overflow-hidden"
    >
      {/* Header */}
      <div className="text-center mb-8">
        <motion.div
          className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 rounded-full mb-4"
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
          <Heart className="w-8 h-8 text-primary-600" />
        </motion.div>
        <h3 className="text-2xl font-bold text-gray-900 mb-2">Life Insurance Consultation</h3>
        <p className="text-gray-600">Get personalized life insurance guidance from our experts</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Personal Information */}
        <div className="space-y-4">
          <h4 className="text-lg font-semibold text-gray-900 flex items-center">
            <User className="w-5 h-5 mr-2 text-primary-600" />
            Personal Information
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Full Name"
              type="text"
              value={formData.name}
              onChange={(e) => handleChange('name', e.target.value)}
              placeholder="Enter your full name"
              required
            />
            <Input
              label="Email Address"
              type="email"
              value={formData.email}
              onChange={(e) => handleChange('email', e.target.value)}
              placeholder="Enter your email"
              required
            />
            <Input
              label="Phone Number"
              type="tel"
              value={formData.phone}
              onChange={(e) => handleChange('phone', e.target.value)}
              placeholder="Enter your phone number"
              required
            />
            <Input
              label="Age"
              type="number"
              value={formData.age}
              onChange={(e) => handleChange('age', e.target.value)}
              placeholder="Enter your age"
              required
            />
            <Select
              label="Gender"
              value={formData.gender}
              onChange={(e) => handleChange('gender', e.target.value)}
              options={[
                { value: '', label: 'Select Gender' },
                { value: 'male', label: 'Male' },
                { value: 'female', label: 'Female' },
                { value: 'other', label: 'Other' }
              ]}
              required
            />
            <Input
              label="Occupation"
              type="text"
              value={formData.occupation}
              onChange={(e) => handleChange('occupation', e.target.value)}
              placeholder="Enter your occupation"
              required
            />
          </div>
        </div>

        {/* Financial Information */}
        <div className="space-y-4">
          <h4 className="text-lg font-semibold text-gray-900 flex items-center">
            <DollarSign className="w-5 h-5 mr-2 text-primary-600" />
            Financial Information
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Select
              label="Annual Income"
              value={formData.annualIncome}
              onChange={(e) => handleChange('annualIncome', e.target.value)}
              options={[
                { value: '', label: 'Select Annual Income' },
                { value: '0-3L', label: '₹0 - ₹3 Lakhs' },
                { value: '3-5L', label: '₹3 - ₹5 Lakhs' },
                { value: '5-10L', label: '₹5 - ₹10 Lakhs' },
                { value: '10-20L', label: '₹10 - ₹20 Lakhs' },
                { value: '20L+', label: '₹20 Lakhs+' }
              ]}
              required
            />
            <Select
              label="Existing Life Insurance"
              value={formData.existingInsurance}
              onChange={(e) => handleChange('existingInsurance', e.target.value)}
              options={[
                { value: '', label: 'Select Status' },
                { value: 'none', label: 'No existing policy' },
                { value: 'term', label: 'Term Life Insurance' },
                { value: 'whole', label: 'Whole Life Insurance' },
                { value: 'endowment', label: 'Endowment Plan' },
                { value: 'ulip', label: 'ULIP' }
              ]}
              required
            />
            <Select
              label="Desired Coverage Amount"
              value={formData.coverageAmount}
              onChange={(e) => handleChange('coverageAmount', e.target.value)}
              options={[
                { value: '', label: 'Select Coverage Amount' },
                { value: '5-10L', label: '₹5 - ₹10 Lakhs' },
                { value: '10-25L', label: '₹10 - ₹25 Lakhs' },
                { value: '25-50L', label: '₹25 - ₹50 Lakhs' },
                { value: '50L-1C', label: '₹50 Lakhs - ₹1 Crore' },
                { value: '1C+', label: '₹1 Crore+' }
              ]}
              required
            />
            <Select
              label="Policy Term Preference"
              value={formData.policyTerm}
              onChange={(e) => handleChange('policyTerm', e.target.value)}
              options={[
                { value: '', label: 'Select Policy Term' },
                { value: '10-15', label: '10-15 years' },
                { value: '15-20', label: '15-20 years' },
                { value: '20-25', label: '20-25 years' },
                { value: '25-30', label: '25-30 years' },
                { value: 'whole-life', label: 'Whole Life' }
              ]}
              required
            />
          </div>
        </div>

        {/* Health Information */}
        <div className="space-y-4">
          <h4 className="text-lg font-semibold text-gray-900 flex items-center">
            <Heart className="w-5 h-5 mr-2 text-primary-600" />
            Health Information
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Select
              label="Current Health Status"
              value={formData.healthStatus}
              onChange={(e) => handleChange('healthStatus', e.target.value)}
              options={[
                { value: '', label: 'Select Health Status' },
                { value: 'excellent', label: 'Excellent' },
                { value: 'good', label: 'Good' },
                { value: 'fair', label: 'Fair' },
                { value: 'poor', label: 'Poor' }
              ]}
              required
            />
            <Select
              label="Smoking Status"
              value={formData.smokingStatus}
              onChange={(e) => handleChange('smokingStatus', e.target.value)}
              options={[
                { value: '', label: 'Select Smoking Status' },
                { value: 'never', label: 'Never Smoked' },
                { value: 'former', label: 'Former Smoker' },
                { value: 'current', label: 'Current Smoker' }
              ]}
              required
            />
            <Select
              label="Family History of Critical Illness"
              value={formData.familyHistory}
              onChange={(e) => handleChange('familyHistory', e.target.value)}
              options={[
                { value: '', label: 'Select Family History' },
                { value: 'none', label: 'No family history' },
                { value: 'diabetes', label: 'Diabetes' },
                { value: 'heart', label: 'Heart Disease' },
                { value: 'cancer', label: 'Cancer' },
                { value: 'other', label: 'Other' }
              ]}
              required
            />
            <Input
              label="Beneficiaries"
              type="text"
              value={formData.beneficiaries}
              onChange={(e) => handleChange('beneficiaries', e.target.value)}
              placeholder="Who will be the beneficiaries?"
              required
            />
          </div>
        </div>

        {/* Additional Information */}
        <div className="space-y-4">
          <h4 className="text-lg font-semibold text-gray-900">Additional Information</h4>
          <Textarea
            label="Specific Requirements or Questions"
            value={formData.message}
            onChange={(e) => handleChange('message', e.target.value)}
            placeholder="Tell us about your specific life insurance needs, any questions, or special requirements..."
            rows={4}
          />
        </div>

        {/* Submit Button */}
        <motion.div
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <Button
            type="submit"
            className="w-full bg-primary-600 hover:bg-primary-700 text-white py-4 text-lg font-semibold"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <div className="flex items-center justify-center">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                Submitting...
              </div>
            ) : (
              <div className="flex items-center justify-center">
                <CheckCircle className="w-5 h-5 mr-2" />
                Get Expert Life Insurance Consultation
              </div>
            )}
          </Button>
        </motion.div>

        <p className="text-xs text-gray-500 text-center">
          By submitting this form, you agree to our Privacy Policy and Terms of Service. 
          Our experts will contact you within 24 hours.
        </p>
      </form>
    </motion.div>
  );
}
