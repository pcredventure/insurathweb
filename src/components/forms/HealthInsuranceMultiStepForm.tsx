'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Label } from '@/components/ui/Label';
import { Select } from '@/components/ui/Select';
import { CheckCircle, Heart, Users, Calendar, ArrowRight, ArrowLeft } from 'lucide-react';

export function HealthInsuranceMultiStepForm() {
  const [currentStep, setCurrentStep] = useState(1);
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
    desiredCoverage: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSelectChange = (id: string, value: string) => {
    setFormData({ ...formData, [id]: value });
  };

  const nextStep = () => {
    if (currentStep < 2) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Health Insurance Form Submitted:', formData);
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setCurrentStep(1);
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
        desiredCoverage: ''
      });
    }, 3000);
  };

  const isStepValid = (step: number) => {
    switch (step) {
      case 1:
        return formData.name && formData.email && formData.phone && formData.age && formData.gender && formData.city;
      case 2:
        return formData.familyMembers && formData.existingHealthInsurance;
      default:
        return false;
    }
  };

  const steps = [
    {
      number: 1,
      title: 'Personal Information',
      description: 'Tell us about yourself and your location',
      icon: <Heart className="w-5 h-5" />
    },
    {
      number: 2,
      title: 'Insurance Needs',
      description: 'What coverage are you looking for?',
      icon: <CheckCircle className="w-5 h-5" />
    }
  ];

  if (isSubmitted) {
    return (
      <motion.div
        className="text-center py-8"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <motion.div
          className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4"
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 0.6, repeat: Infinity }}
        >
          <CheckCircle className="w-8 h-8 text-green-600" />
        </motion.div>
        <h3 className="text-2xl font-bold text-gray-900 mb-2">Thank You!</h3>
        <p className="text-gray-600 mb-4">We've received your information and will contact you soon.</p>
        <p className="text-sm text-gray-500">Our health insurance experts will reach out within 24 hours.</p>
      </motion.div>
    );
  }

  return (
    <div className="w-full px-4 sm:px-0">
      {/* Progress Steps */}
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
              <p className={`text-xs sm:text-sm mt-2 text-center max-w-16 sm:max-w-20 ${currentStep >= step.number ? 'text-primary-600 font-semibold' : 'text-gray-500'}`}>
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

      {/* Step Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        >
          <div className="text-center mb-6">
            <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">
              {steps[currentStep - 1].title}
            </h3>
            <p className="text-gray-600 text-sm">
              {steps[currentStep - 1].description}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Step 1: Personal Information */}
            {currentStep === 1 && (
              <>
                {/* Full Name - Full Width */}
                <div>
                  <Label htmlFor="name" className="text-gray-700 font-semibold">
                    Full Name *
                  </Label>
                  <Input
                    id="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className="mt-1"
                    required
                  />
                </div>
                
                {/* Email and Phone - Side by Side */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="email" className="text-gray-700 font-semibold">
                      Email Address *
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Enter your email"
                      className="mt-1"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone" className="text-gray-700 font-semibold">
                      Phone Number *
                    </Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Enter your phone number"
                      className="mt-1"
                      required
                    />
                  </div>
                </div>
                
                {/* Age and Gender - Side by Side */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="age" className="text-gray-700 font-semibold">
                      Age *
                    </Label>
                    <Select
                      id="age"
                      value={formData.age}
                      onChange={(e) => handleSelectChange('age', e.target.value)}
                      className="mt-1"
                      required
                      options={[
                        { value: '', label: 'Select your age' },
                        ...Array.from({ length: 50 }, (_, i) => ({
                          value: (i + 18).toString(),
                          label: `${i + 18} years`
                        }))
                      ]}
                    />
                  </div>
                  <div>
                    <Label htmlFor="gender" className="text-gray-700 font-semibold">
                      Gender *
                    </Label>
                    <Select
                      id="gender"
                      value={formData.gender}
                      onChange={(e) => handleSelectChange('gender', e.target.value)}
                      className="mt-1"
                      required
                      options={[
                        { value: '', label: 'Select gender' },
                        { value: 'male', label: 'Male' },
                        { value: 'female', label: 'Female' },
                        { value: 'other', label: 'Other' }
                      ]}
                    />
                  </div>
                </div>
                
                {/* City - Full Width */}
                <div>
                  <Label htmlFor="city" className="text-gray-700 font-semibold">
                    City *
                  </Label>
                  <Input
                    id="city"
                    type="text"
                    value={formData.city}
                    onChange={handleChange}
                    placeholder="Enter your city"
                    className="mt-1"
                    required
                  />
                </div>
              </>
            )}

            {/* Step 2: Insurance Needs */}
            {currentStep === 2 && (
              <>
                {/* Family Members and Existing Insurance - Side by Side */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="familyMembers" className="text-gray-700 font-semibold">
                      Coverage Type *
                    </Label>
                    <Select
                      id="familyMembers"
                      value={formData.familyMembers}
                      onChange={(e) => handleSelectChange('familyMembers', e.target.value)}
                      className="mt-1"
                      required
                      options={[
                        { value: '', label: 'Select coverage type' },
                        { value: 'individual', label: 'Individual' },
                        { value: 'floater', label: 'Floater' }
                      ]}
                    />
                  </div>
                  <div>
                    <Label htmlFor="existingHealthInsurance" className="text-gray-700 font-semibold">
                      Existing Health Insurance *
                    </Label>
                    <Select
                      id="existingHealthInsurance"
                      value={formData.existingHealthInsurance}
                      onChange={(e) => handleSelectChange('existingHealthInsurance', e.target.value)}
                      className="mt-1"
                      required
                      options={[
                        { value: '', label: 'Select option' },
                        { value: 'no', label: 'No existing insurance' },
                        { value: 'yes', label: 'Have existing insurance' },
                        { value: 'expired', label: 'Previous insurance expired' }
                      ]}
                    />
                  </div>
                </div>
                
                {/* Pre-existing Conditions and Desired Coverage - Side by Side */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="preExistingConditions" className="text-gray-700 font-semibold">
                      Pre-existing Conditions
                    </Label>
                    <Select
                      id="preExistingConditions"
                      value={formData.preExistingConditions}
                      onChange={(e) => handleSelectChange('preExistingConditions', e.target.value)}
                      className="mt-1"
                      options={[
                        { value: '', label: 'Select option' },
                        { value: 'none', label: 'No pre-existing conditions' },
                        { value: 'diabetes', label: 'Diabetes' },
                        { value: 'hypertension', label: 'Hypertension' },
                        { value: 'heart', label: 'Heart conditions' },
                        { value: 'other', label: 'Other conditions' }
                      ]}
                    />
                  </div>
                  <div>
                    <Label htmlFor="desiredCoverage" className="text-gray-700 font-semibold">
                      Desired Coverage Amount
                    </Label>
                    <Select
                      id="desiredCoverage"
                      value={formData.desiredCoverage}
                      onChange={(e) => handleSelectChange('desiredCoverage', e.target.value)}
                      className="mt-1"
                      options={[
                        { value: '', label: 'Select coverage amount' },
                        { value: '2-5', label: '₹2-5 Lakhs' },
                        { value: '5-10', label: '₹5-10 Lakhs' },
                        { value: '10-25', label: '₹10-25 Lakhs' },
                        { value: '25-50', label: '₹25-50 Lakhs' },
                        { value: '50+', label: '₹50+ Lakhs' }
                      ]}
                    />
                  </div>
                </div>
              </>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between pt-6">
              <Button
                type="button"
                variant="outline"
                onClick={prevStep}
                disabled={currentStep === 1}
                className="flex items-center"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Previous
              </Button>

              {currentStep < 2 ? (
                <Button
                  type="button"
                  onClick={nextStep}
                  disabled={!isStepValid(currentStep)}
                  className="flex items-center bg-primary-600 hover:bg-primary-700"
                >
                  Next
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              ) : (
                <Button
                  type="submit"
                  disabled={!isStepValid(currentStep)}
                  className="flex items-center bg-primary-600 hover:bg-primary-700"
                >
                  Get Quote
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              )}
            </div>
          </form>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
