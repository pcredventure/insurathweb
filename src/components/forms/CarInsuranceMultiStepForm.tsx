'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Label } from '@/components/ui/Label';
import { Select } from '@/components/ui/Select';
import { Textarea } from '@/components/ui/Textarea';
import { CheckCircle, Car, Wrench, ArrowRight, ArrowLeft } from 'lucide-react';

export function CarInsuranceMultiStepForm() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    city: '',
    vehicleMake: '',
    vehicleModel: '',
    manufacturingYear: '',
    registrationYear: '',
    registrationNumber: '',
    existingInsurance: '',
    claimHistory: '',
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
      console.log('Car Insurance Form Submitted:', formData);
      setIsSubmitted(true);
      setTimeout(() => {
        setIsSubmitted(false);
        setFormData({
          name: '',
          email: '',
          phone: '',
          city: '',
          vehicleMake: '',
          vehicleModel: '',
          manufacturingYear: '',
          registrationYear: '',
          registrationNumber: '',
          existingInsurance: '',
          claimHistory: '',
          desiredCoverage: ''
        });
        setCurrentStep(1);
      }, 3000);
    }
  };

  const isStepValid = (step: number) => {
    switch (step) {
      case 1:
        return formData.name && formData.email && formData.phone && formData.city;
      case 2:
        return formData.vehicleMake && formData.vehicleModel && formData.manufacturingYear && formData.registrationYear;
      default:
        return false;
    }
  };

  const steps = [
    {
      number: 1,
      title: 'Personal Information',
      description: 'Tell us about yourself and your location',
      icon: <Car className="w-5 h-5" />
    },
    {
      number: 2,
      title: 'Vehicle Details',
      description: 'Tell us about your vehicle',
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

            {/* Step 2: Vehicle Details */}
            {currentStep === 2 && (
              <>
                {/* Vehicle Make and Model - Side by Side */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="vehicleMake" className="text-gray-700 font-semibold">
                      Vehicle Make *
                    </Label>
                    <Input
                      id="vehicleMake"
                      type="text"
                      value={formData.vehicleMake}
                      onChange={handleChange}
                      placeholder="e.g., Maruti Suzuki, Hyundai, Tata"
                      className="mt-1"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="vehicleModel" className="text-gray-700 font-semibold">
                      Vehicle Model *
                    </Label>
                    <Input
                      id="vehicleModel"
                      type="text"
                      value={formData.vehicleModel}
                      onChange={handleChange}
                      placeholder="Enter vehicle model"
                      className="mt-1"
                      required
                    />
                  </div>
                </div>
                
                {/* Manufacturing Year and Registration Year - Side by Side */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="manufacturingYear" className="text-gray-700 font-semibold">
                      Car Manufacturing Year *
                    </Label>
                    <Select
                      id="manufacturingYear"
                      value={formData.manufacturingYear}
                      onChange={(e) => handleSelectChange('manufacturingYear', e.target.value)}
                      className="mt-1"
                      required
                      options={[
                        { value: '', label: 'Select manufacturing year' },
                        ...Array.from({ length: 15 }, (_, i) => ({
                          value: (2024 - i).toString(),
                          label: (2024 - i).toString()
                        }))
                      ]}
                    />
                  </div>
                  <div>
                    <Label htmlFor="registrationYear" className="text-gray-700 font-semibold">
                      Registration Year *
                    </Label>
                    <Select
                      id="registrationYear"
                      value={formData.registrationYear}
                      onChange={(e) => handleSelectChange('registrationYear', e.target.value)}
                      className="mt-1"
                      required
                      options={[
                        { value: '', label: 'Select year' },
                        ...Array.from({ length: 15 }, (_, i) => ({
                          value: (2024 - i).toString(),
                          label: (2024 - i).toString()
                        }))
                      ]}
                    />
                  </div>
                </div>
                
                {/* Registration Number - Full Width */}
                <div>
                  <Label htmlFor="registrationNumber" className="text-gray-700 font-semibold">
                    Registration Number
                  </Label>
                  <Input
                    id="registrationNumber"
                    type="text"
                    value={formData.registrationNumber}
                    onChange={handleChange}
                    placeholder="Enter registration number"
                    className="mt-1"
                  />
                </div>
                
                {/* Existing Insurance and Claim History - Side by Side */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="existingInsurance" className="text-gray-700 font-semibold">
                      Existing Car Insurance
                    </Label>
                    <Select
                      id="existingInsurance"
                      value={formData.existingInsurance}
                      onChange={(e) => handleSelectChange('existingInsurance', e.target.value)}
                      className="mt-1"
                      options={[
                        { value: '', label: 'Select option' },
                        { value: 'no', label: 'No existing insurance' },
                        { value: 'yes', label: 'Have existing insurance' },
                        { value: 'expired', label: 'Previous insurance expired' }
                      ]}
                    />
                  </div>
                  <div>
                    <Label htmlFor="claimHistory" className="text-gray-700 font-semibold">
                      Claim History
                    </Label>
                    <Select
                      id="claimHistory"
                      value={formData.claimHistory}
                      onChange={(e) => handleSelectChange('claimHistory', e.target.value)}
                      className="mt-1"
                      options={[
                        { value: '', label: 'Select option' },
                        { value: 'none', label: 'No claims' },
                        { value: '1-2', label: '1-2 claims' },
                        { value: '3-5', label: '3-5 claims' },
                        { value: '5+', label: '5+ claims' }
                      ]}
                    />
                  </div>
                </div>
                
                {/* Desired Coverage - Full Width */}
                <div>
                  <Label htmlFor="desiredCoverage" className="text-gray-700 font-semibold">
                    Desired Coverage Type
                  </Label>
                  <Select
                    id="desiredCoverage"
                    value={formData.desiredCoverage}
                    onChange={(e) => handleSelectChange('desiredCoverage', e.target.value)}
                    className="mt-1"
                    options={[
                      { value: '', label: 'Select coverage type' },
                      { value: 'third-party', label: 'Third party only' },
                      { value: 'comprehensive', label: 'Comprehensive' }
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
