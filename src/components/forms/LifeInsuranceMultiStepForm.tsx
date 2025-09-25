'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Label } from '@/components/ui/Label';
import { Select } from '@/components/ui/Select';
import { Textarea } from '@/components/ui/Textarea';
import { CheckCircle, Heart, Users, Calendar, ArrowRight, ArrowLeft } from 'lucide-react';

export function LifeInsuranceMultiStepForm() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    age: '',
    gender: '',
    city: '',
    familyMembers: '',
    income: '',
    existingLifeInsurance: '',
    healthConditions: '',
    desiredCoverage: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSelectChange = (id: string, value: string) => {
    setFormData({ ...formData, [id]: value });
  };

  const nextStep = () => {
    if (currentStep < 2 && isStepValid(currentStep)) {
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
    if (isStepValid(currentStep)) {
      console.log('Life Insurance Form Submitted:', formData);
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
          income: '',
          existingLifeInsurance: '',
          healthConditions: '',
          desiredCoverage: ''
        });
        setCurrentStep(1); // Reset to first step after submission
      }, 3000);
    }
  };

  const isStepValid = (step: number) => {
    switch (step) {
      case 1:
        return formData.name && formData.email && formData.phone && formData.age && formData.gender && formData.city;
      case 2:
        return formData.familyMembers && formData.income && formData.existingLifeInsurance;
      default:
        return false;
    }
  };

  const steps = [
    {
      number: 1,
      title: 'Personal Information',
      description: 'Tell us about yourself and your family',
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
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
        <h3 className="text-2xl font-bold text-gray-900 mb-2">Thank You!</h3>
        <p className="text-gray-600">Your request has been submitted. Our experts will contact you shortly.</p>
      </motion.div>
    );
  }

  const formVariants = {
    hidden: { opacity: 0, x: 100 },
    visible: { opacity: 1, x: 0 },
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

      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          variants={formVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          transition={{ duration: 0.3 }}
        >
          <div className="text-center mb-6">
            <h3 className="text-xl font-bold text-gray-900 mb-2">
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
                {/* Family Members and Income - Side by Side */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="familyMembers" className="text-gray-700 font-semibold">
                      Family Members to Cover *
                    </Label>
                    <Select
                      id="familyMembers"
                      value={formData.familyMembers}
                      onChange={(e) => handleSelectChange('familyMembers', e.target.value)}
                      className="mt-1"
                      required
                      options={[
                        { value: '', label: 'Select family size' },
                        { value: 'individual', label: 'Individual' },
                        { value: 'couple', label: 'Couple' },
                        { value: 'family-3', label: 'Family (3 members)' },
                        { value: 'family-4', label: 'Family (4 members)' },
                        { value: 'family-5+', label: 'Family (5+ members)' }
                      ]}
                    />
                  </div>
                  <div>
                    <Label htmlFor="income" className="text-gray-700 font-semibold">
                      Annual Income *
                    </Label>
                    <Select
                      id="income"
                      value={formData.income}
                      onChange={(e) => handleSelectChange('income', e.target.value)}
                      className="mt-1"
                      required
                      options={[
                        { value: '', label: 'Select income range' },
                        { value: '2-5', label: '₹2-5 Lakhs' },
                        { value: '5-10', label: '₹5-10 Lakhs' },
                        { value: '10-25', label: '₹10-25 Lakhs' },
                        { value: '25-50', label: '₹25-50 Lakhs' },
                        { value: '50+', label: '₹50+ Lakhs' }
                      ]}
                    />
                  </div>
                </div>
                
                {/* Existing Insurance and Health Conditions - Side by Side */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="existingLifeInsurance" className="text-gray-700 font-semibold">
                      Existing Life Insurance *
                    </Label>
                    <Select
                      id="existingLifeInsurance"
                      value={formData.existingLifeInsurance}
                      onChange={(e) => handleSelectChange('existingLifeInsurance', e.target.value)}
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
                  <div>
                    <Label htmlFor="healthConditions" className="text-gray-700 font-semibold">
                      Health Conditions
                    </Label>
                    <Select
                      id="healthConditions"
                      value={formData.healthConditions}
                      onChange={(e) => handleSelectChange('healthConditions', e.target.value)}
                      className="mt-1"
                      options={[
                        { value: '', label: 'Select option' },
                        { value: 'none', label: 'No health conditions' },
                        { value: 'diabetes', label: 'Diabetes' },
                        { value: 'hypertension', label: 'Hypertension' },
                        { value: 'heart', label: 'Heart conditions' },
                        { value: 'other', label: 'Other conditions' }
                      ]}
                    />
                  </div>
                </div>
                
                {/* Desired Coverage - Full Width */}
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
                      { value: '10-25', label: '₹10-25 Lakhs' },
                      { value: '25-50', label: '₹25-50 Lakhs' },
                      { value: '50-100', label: '₹50-100 Lakhs' },
                      { value: '100-500', label: '₹100-500 Lakhs' },
                      { value: '500+', label: '₹500+ Lakhs' }
                    ]}
                  />
                </div>
              </>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between pt-6">
              <Button
                type="button"
                onClick={prevStep}
                disabled={currentStep === 1}
                variant="outline"
                className="flex items-center border-primary-600 text-primary-600 hover:bg-primary-50"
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
