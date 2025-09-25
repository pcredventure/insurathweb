'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Label } from '@/components/ui/Label';
import { Select } from '@/components/ui/Select';
import { Plane, Calendar, Users, CheckCircle } from 'lucide-react';

const steps = [
  {
    number: 1,
    title: 'Personal Information',
    icon: <Users className="w-5 h-5" />
  },
  {
    number: 2,
    title: 'Trip Details',
    icon: <Plane className="w-5 h-5" />
  }
];

export function TravelInsuranceMultiStepForm() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    // Step 1: Personal Information
    name: '',
    email: '',
    phone: '',
    age: '',
    gender: '',
    
    // Step 2: Trip Details
    destination: '',
    tripType: '',
    travelDates: '',
    travelers: '',
    existingCoverage: '',
    coverageType: ''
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
    console.log('Travel Insurance Form Submitted:', formData);
    alert('Thank you! We will contact you soon with your travel insurance quote.');
  };

  const isStep1Valid = formData.name && formData.email && formData.phone && formData.age && formData.gender;
  const isStep2Valid = formData.destination && formData.tripType && formData.travelDates && formData.travelers;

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
                    Personal Information
                  </h3>
                  <p className="text-gray-600">Tell us about yourself</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      type="text"
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      placeholder="Enter your full name"
                      required
                    />
                  </div>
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
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                  <div>
                    <Label htmlFor="age">Age *</Label>
                    <Select
                      id="age"
                      value={formData.age}
                      onChange={(e) => handleInputChange('age', e.target.value)}
                      options={[
                        { value: '18-25', label: '18-25 years' },
                        { value: '26-35', label: '26-35 years' },
                        { value: '36-45', label: '36-45 years' },
                        { value: '46-55', label: '46-55 years' },
                        { value: '56-65', label: '56-65 years' },
                        { value: '65+', label: '65+ years' }
                      ]}
                      required
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="gender">Gender *</Label>
                  <Select
                    id="gender"
                    value={formData.gender}
                    onChange={(e) => handleInputChange('gender', e.target.value)}
                    options={[
                      { value: 'male', label: 'Male' },
                      { value: 'female', label: 'Female' },
                      { value: 'other', label: 'Other' }
                    ]}
                    required
                  />
                </div>
              </div>
            )}

            {currentStep === 2 && (
              <div className="space-y-6">
                <div className="text-center mb-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    Trip Details
                  </h3>
                  <p className="text-gray-600">Tell us about your travel plans</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="destination">Destination *</Label>
                    <Input
                      id="destination"
                      type="text"
                      value={formData.destination}
                      onChange={(e) => handleInputChange('destination', e.target.value)}
                      placeholder="Enter destination country/city"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="tripType">Trip Type *</Label>
                    <Select
                      id="tripType"
                      value={formData.tripType}
                      onChange={(e) => handleInputChange('tripType', e.target.value)}
                      options={[
                        { value: 'leisure', label: 'Leisure/Vacation' },
                        { value: 'business', label: 'Business' },
                        { value: 'study', label: 'Study/Education' },
                        { value: 'medical', label: 'Medical' },
                        { value: 'other', label: 'Other' }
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
                      value={formData.travelDates}
                      onChange={(e) => handleInputChange('travelDates', e.target.value)}
                      placeholder="e.g., Dec 15-25, 2024"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="travelers">Number of Travelers *</Label>
                    <Select
                      id="travelers"
                      value={formData.travelers}
                      onChange={(e) => handleInputChange('travelers', e.target.value)}
                      options={[
                        { value: '1', label: '1 person' },
                        { value: '2', label: '2 people' },
                        { value: '3-4', label: '3-4 people' },
                        { value: '5-6', label: '5-6 people' },
                        { value: '7+', label: '7+ people' }
                      ]}
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="existingCoverage">Existing Travel Insurance</Label>
                    <Select
                      id="existingCoverage"
                      value={formData.existingCoverage}
                      onChange={(e) => handleInputChange('existingCoverage', e.target.value)}
                      options={[
                        { value: 'none', label: 'No existing coverage' },
                        { value: 'basic', label: 'Basic coverage' },
                        { value: 'comprehensive', label: 'Comprehensive coverage' },
                        { value: 'premium', label: 'Premium coverage' }
                      ]}
                    />
                  </div>
                  <div>
                    <Label htmlFor="coverageType">Desired Coverage Type</Label>
                    <Select
                      id="coverageType"
                      value={formData.coverageType}
                      onChange={(e) => handleInputChange('coverageType', e.target.value)}
                      options={[
                        { value: 'basic', label: 'Basic Coverage' },
                        { value: 'standard', label: 'Standard Coverage' },
                        { value: 'comprehensive', label: 'Comprehensive Coverage' },
                        { value: 'premium', label: 'Premium Coverage' }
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
