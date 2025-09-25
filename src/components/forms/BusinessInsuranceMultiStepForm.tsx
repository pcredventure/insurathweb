'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Label } from '@/components/ui/Label';
import { Select } from '@/components/ui/Select';
import { Building, Users, CheckCircle, Briefcase } from 'lucide-react';

const steps = [
  {
    number: 1,
    title: 'Business Information',
    icon: <Building className="w-5 h-5" />
  },
  {
    number: 2,
    title: 'Coverage Needs',
    icon: <Briefcase className="w-5 h-5" />
  }
];

export function BusinessInsuranceMultiStepForm() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    // Step 1: Business Information
    companyName: '',
    contactName: '',
    email: '',
    phone: '',
    businessType: '',
    industry: '',
    annualRevenue: '',
    employees: '',
    
    // Step 2: Coverage Needs
    existingInsurance: '',
    coverageType: '',
    propertyValue: '',
    liabilityNeeds: '',
    cyberCoverage: '',
    priorityCoverage: ''
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleNext = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Business Insurance Form Submitted:', formData);
    alert('Thank you! We will contact you soon with your business insurance quote.');
  };

  const isStep1Valid = formData.companyName && formData.contactName && formData.email && formData.phone && formData.businessType && formData.industry;
  const isStep2Valid = formData.coverageType && formData.propertyValue && formData.liabilityNeeds;

  const formVariants = {
    enter: { opacity: 0, x: 100 },
    center: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -100 },
  };

  return (
    <div className="w-full px-4 sm:px-0">
      {/* Progress Indicator */}
      <div className="flex justify-between items-center mb-8 relative">
        {steps.map((step, index) => (
          <React.Fragment key={step.number}>
            <div className="flex flex-col items-center relative z-10">
              <motion.div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-white transition-all duration-300 ${
                  currentStep >= step.number ? 'bg-primary-600' : 'bg-gray-300'
                }`}
                initial={{ scale: 0.8 }}
                animate={{ scale: currentStep === step.number ? 1.1 : 1 }}
                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
              >
                {step.icon}
              </motion.div>
              <p className={`text-xs mt-2 text-center max-w-20 ${currentStep >= step.number ? 'text-primary-600 font-semibold' : 'text-gray-500'}`}>
                {step.title}
              </p>
            </div>
            {index < steps.length - 1 && (
              <div className="flex-1 h-1 bg-gray-300 absolute top-5 left-1/2 right-1/2 -translate-x-1/2 z-0">
                <motion.div
                  className="h-full bg-primary-600"
                  initial={{ width: 0 }}
                  animate={{ width: currentStep > step.number ? '100%' : '0%' }}
                  transition={{ duration: 0.5 }}
                />
              </div>
            )}
          </React.Fragment>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          variants={formVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.3 }}
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            {currentStep === 1 && (
              <div className="space-y-6">
                <div className="text-center mb-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    Business Information
                  </h3>
                  <p className="text-gray-600">Tell us about your business</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="companyName">Company Name *</Label>
                    <Input
                      id="companyName"
                      type="text"
                      value={formData.companyName}
                      onChange={(e) => handleInputChange('companyName', e.target.value)}
                      placeholder="Enter your company name"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="contactName">Contact Person *</Label>
                    <Input
                      id="contactName"
                      type="text"
                      value={formData.contactName}
                      onChange={(e) => handleInputChange('contactName', e.target.value)}
                      placeholder="Enter contact person name"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      placeholder="Enter your email"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone Number *</Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                      placeholder="Enter your phone number"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="businessType">Business Type *</Label>
                    <Select
                      id="businessType"
                      value={formData.businessType}
                      onChange={(e) => handleInputChange('businessType', e.target.value)}
                      options={[
                        { value: '', label: 'Select business type' },
                        { value: 'pvt-limited', label: 'Private Limited' },
                        { value: 'proprietorship', label: 'Proprietorship' },
                        { value: 'partnership', label: 'Partnership' },
                        { value: 'llp', label: 'LLP (Limited Liability Partnership)' },
                        { value: 'public-limited', label: 'Public Limited' },
                        { value: 'one-person-company', label: 'One Person Company (OPC)' },
                        { value: 'section-8-company', label: 'Section 8 Company' },
                        { value: 'others', label: 'Others' }
                      ]}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="industry">Industry *</Label>
                    <Select
                      id="industry"
                      value={formData.industry}
                      onChange={(e) => handleInputChange('industry', e.target.value)}
                      options={[
                        { value: 'retail', label: 'Retail' },
                        { value: 'manufacturing', label: 'Manufacturing' },
                        { value: 'services', label: 'Professional Services' },
                        { value: 'healthcare', label: 'Healthcare' },
                        { value: 'technology', label: 'Technology' },
                        { value: 'construction', label: 'Construction' },
                        { value: 'hospitality', label: 'Hospitality' },
                        { value: 'other', label: 'Other' }
                      ]}
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="annualRevenue">Annual Revenue</Label>
                    <Select
                      id="annualRevenue"
                      value={formData.annualRevenue}
                      onChange={(e) => handleInputChange('annualRevenue', e.target.value)}
                      options={[
                        { value: 'under-100k', label: 'Under ₹1 Lakh' },
                        { value: '100k-500k', label: '₹1-5 Lakhs' },
                        { value: '500k-1m', label: '₹5-10 Lakhs' },
                        { value: '1m-5m', label: '₹10-50 Lakhs' },
                        { value: '5m-10m', label: '₹50 Lakhs - 1 Crore' },
                        { value: 'over-10m', label: 'Over ₹1 Crore' }
                      ]}
                    />
                  </div>
                  <div>
                    <Label htmlFor="employees">Number of Employees</Label>
                    <Select
                      id="employees"
                      value={formData.employees}
                      onChange={(e) => handleInputChange('employees', e.target.value)}
                      options={[
                        { value: '1-5', label: '1-5 employees' },
                        { value: '6-20', label: '6-20 employees' },
                        { value: '21-50', label: '21-50 employees' },
                        { value: '51-100', label: '51-100 employees' },
                        { value: '100+', label: '100+ employees' }
                      ]}
                    />
                  </div>
                </div>
              </div>
            )}

            {currentStep === 2 && (
              <div className="space-y-6">
                <div className="text-center mb-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    Coverage Needs
                  </h3>
                  <p className="text-gray-600">Tell us about your insurance requirements</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="existingInsurance">Existing Business Insurance</Label>
                    <Select
                      id="existingInsurance"
                      value={formData.existingInsurance}
                      onChange={(e) => handleInputChange('existingInsurance', e.target.value)}
                      options={[
                        { value: 'none', label: 'No existing coverage' },
                        { value: 'basic', label: 'Basic coverage' },
                        { value: 'comprehensive', label: 'Comprehensive coverage' },
                        { value: 'premium', label: 'Premium coverage' }
                      ]}
                    />
                  </div>
                  <div>
                    <Label htmlFor="coverageType">Primary Coverage Type *</Label>
                    <Select
                      id="coverageType"
                      value={formData.coverageType}
                      onChange={(e) => handleInputChange('coverageType', e.target.value)}
                      options={[
                        { value: 'general-liability', label: 'General Liability' },
                        { value: 'property', label: 'Property Insurance' },
                        { value: 'professional', label: 'Professional Liability' },
                        { value: 'cyber', label: 'Cyber Liability' },
                        { value: 'comprehensive', label: 'Comprehensive Package' }
                      ]}
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="propertyValue">Property Value (₹) *</Label>
                    <Input
                      id="propertyValue"
                      type="text"
                      value={formData.propertyValue}
                      onChange={(e) => handleInputChange('propertyValue', e.target.value)}
                      placeholder="Enter estimated property value"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="liabilityNeeds">Liability Coverage Needs *</Label>
                    <Select
                      id="liabilityNeeds"
                      value={formData.liabilityNeeds}
                      onChange={(e) => handleInputChange('liabilityNeeds', e.target.value)}
                      options={[
                        { value: 'basic', label: 'Basic (₹5-10 Lakhs)' },
                        { value: 'standard', label: 'Standard (₹10-25 Lakhs)' },
                        { value: 'high', label: 'High (₹25-50 Lakhs)' },
                        { value: 'premium', label: 'Premium (₹50+ Lakhs)' }
                      ]}
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="cyberCoverage">Cyber Security Coverage</Label>
                    <Select
                      id="cyberCoverage"
                      value={formData.cyberCoverage}
                      onChange={(e) => handleInputChange('cyberCoverage', e.target.value)}
                      options={[
                        { value: 'not-needed', label: 'Not needed' },
                        { value: 'basic', label: 'Basic coverage' },
                        { value: 'comprehensive', label: 'Comprehensive coverage' },
                        { value: 'premium', label: 'Premium coverage' }
                      ]}
                    />
                  </div>
                  <div>
                    <Label htmlFor="priorityCoverage">Priority Coverage Area</Label>
                    <Select
                      id="priorityCoverage"
                      value={formData.priorityCoverage}
                      onChange={(e) => handleInputChange('priorityCoverage', e.target.value)}
                      options={[
                        { value: 'property', label: 'Property Protection' },
                        { value: 'liability', label: 'Liability Protection' },
                        { value: 'cyber', label: 'Cyber Security' },
                        { value: 'business-interruption', label: 'Business Interruption' },
                        { value: 'comprehensive', label: 'Comprehensive Coverage' }
                      ]}
                    />
                  </div>
                </div>
              </div>
            )}

            <div className="flex justify-between pt-6">
              {currentStep > 1 && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={handlePrevious}
                  className="px-6 py-2"
                >
                  Previous
                </Button>
              )}
              
              <div className="ml-auto">
                {currentStep < steps.length ? (
                  <Button
                    type="button"
                    onClick={handleNext}
                    disabled={!isStep1Valid}
                    className="px-6 py-2"
                  >
                    Next
                  </Button>
                ) : (
                  <Button
                    type="submit"
                    disabled={!isStep2Valid}
                    className="px-8 py-2 bg-gradient-to-r from-primary-600 to-secondary-500 hover:from-primary-700 hover:to-secondary-600"
                  >
                    Get Quote
                  </Button>
                )}
              </div>
            </div>
          </form>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
