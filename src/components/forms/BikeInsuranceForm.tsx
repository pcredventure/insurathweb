'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Label } from '@/components/ui/Label';
import { Select } from '@/components/ui/Select';
import { Textarea } from '@/components/ui/Textarea';
import { CheckCircle, Bike, Calendar, MapPin, Wrench } from 'lucide-react';

interface BikeInsuranceFormData {
  name: string;
  email: string;
  phone: string;
  bikeMake: string;
  bikeModel: string;
  bikeYear: string;
  bikeVariant: string;
  registrationNumber: string;
  city: string;
  state: string;
  bikeValue: string;
  currentInsurance: string;
  claimHistory: string;
  ncb: string;
  coverageType: string;
  addOns: string;
  message: string;
}

interface BikeInsuranceFormProps {
  onSubmit: (data: BikeInsuranceFormData) => void;
}

export function BikeInsuranceForm({ onSubmit }: BikeInsuranceFormProps) {
  const [formData, setFormData] = useState<BikeInsuranceFormData>({
    name: '',
    email: '',
    phone: '',
    bikeMake: '',
    bikeModel: '',
    bikeYear: '',
    bikeVariant: '',
    registrationNumber: '',
    city: '',
    state: '',
    bikeValue: '',
    currentInsurance: '',
    claimHistory: '',
    ncb: '',
    coverageType: '',
    addOns: '',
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

  const handleChange = (field: keyof BikeInsuranceFormData, value: string) => {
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
          <Bike className="w-8 h-8 text-primary-600" />
        </motion.div>
        <h3 className="text-2xl font-bold text-gray-900 mb-2">Bike Insurance Consultation</h3>
        <p className="text-gray-600">Get personalized bike insurance guidance from our experts</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Personal Information */}
        <div className="space-y-4">
          <h4 className="text-lg font-semibold text-gray-900 flex items-center">
            <CheckCircle className="w-5 h-5 mr-2 text-primary-600" />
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
              label="City"
              type="text"
              value={formData.city}
              onChange={(e) => handleChange('city', e.target.value)}
              placeholder="Enter your city"
              required
            />
          </div>
        </div>

        {/* Vehicle Information */}
        <div className="space-y-4">
          <h4 className="text-lg font-semibold text-gray-900 flex items-center">
            <Bike className="w-5 h-5 mr-2 text-primary-600" />
            Vehicle Information
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Select
              label="Bike Make"
              value={formData.bikeMake}
              onChange={(e) => handleChange('bikeMake', e.target.value)}
              options={[
                { value: '', label: 'Select Bike Make' },
                { value: 'honda', label: 'Honda' },
                { value: 'bajaj', label: 'Bajaj' },
                { value: 'tvs', label: 'TVS' },
                { value: 'yamaha', label: 'Yamaha' },
                { value: 'hero', label: 'Hero' },
                { value: 'royal-enfield', label: 'Royal Enfield' },
                { value: 'suzuki', label: 'Suzuki' },
                { value: 'ktm', label: 'KTM' },
                { value: 'other', label: 'Other' }
              ]}
              required
            />
            <Input
              label="Bike Model"
              type="text"
              value={formData.bikeModel}
              onChange={(e) => handleChange('bikeModel', e.target.value)}
              placeholder="Enter bike model"
              required
            />
            <Input
              label="Manufacturing Year"
              type="number"
              value={formData.bikeYear}
              onChange={(e) => handleChange('bikeYear', e.target.value)}
              placeholder="Enter manufacturing year"
              min="1990"
              max="2024"
              required
            />
            <Input
              label="Bike Variant"
              type="text"
              value={formData.bikeVariant}
              onChange={(e) => handleChange('bikeVariant', e.target.value)}
              placeholder="Enter bike variant"
              required
            />
            <Input
              label="Registration Number"
              type="text"
              value={formData.registrationNumber}
              onChange={(e) => handleChange('registrationNumber', e.target.value)}
              placeholder="Enter registration number"
              required
            />
            <Select
              label="State"
              value={formData.state}
              onChange={(e) => handleChange('state', e.target.value)}
              options={[
                { value: '', label: 'Select State' },
                { value: 'maharashtra', label: 'Maharashtra' },
                { value: 'karnataka', label: 'Karnataka' },
                { value: 'tamil-nadu', label: 'Tamil Nadu' },
                { value: 'delhi', label: 'Delhi' },
                { value: 'gujarat', label: 'Gujarat' },
                { value: 'rajasthan', label: 'Rajasthan' },
                { value: 'west-bengal', label: 'West Bengal' },
                { value: 'uttar-pradesh', label: 'Uttar Pradesh' },
                { value: 'other', label: 'Other' }
              ]}
              required
            />
          </div>
        </div>

        {/* Insurance Information */}
        <div className="space-y-4">
          <h4 className="text-lg font-semibold text-gray-900 flex items-center">
            <Wrench className="w-5 h-5 mr-2 text-primary-600" />
            Insurance Information
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Select
              label="Current Insurance Status"
              value={formData.currentInsurance}
              onChange={(e) => handleChange('currentInsurance', e.target.value)}
              options={[
                { value: '', label: 'Select Status' },
                { value: 'none', label: 'No existing insurance' },
                { value: 'comprehensive', label: 'Comprehensive' },
                { value: 'third-party', label: 'Third Party Only' },
                { value: 'expired', label: 'Expired' }
              ]}
              required
            />
            <Select
              label="Claim History (Last 3 Years)"
              value={formData.claimHistory}
              onChange={(e) => handleChange('claimHistory', e.target.value)}
              options={[
                { value: '', label: 'Select Claim History' },
                { value: 'no-claims', label: 'No Claims' },
                { value: '1-claim', label: '1 Claim' },
                { value: '2-claims', label: '2 Claims' },
                { value: '3+claims', label: '3+ Claims' }
              ]}
              required
            />
            <Select
              label="No Claim Bonus (NCB)"
              value={formData.ncb}
              onChange={(e) => handleChange('ncb', e.target.value)}
              options={[
                { value: '', label: 'Select NCB' },
                { value: '0', label: '0% (No NCB)' },
                { value: '20', label: '20%' },
                { value: '25', label: '25%' },
                { value: '35', label: '35%' },
                { value: '45', label: '45%' },
                { value: '50', label: '50%' }
              ]}
              required
            />
            <Select
              label="Desired Coverage Type"
              value={formData.coverageType}
              onChange={(e) => handleChange('coverageType', e.target.value)}
              options={[
                { value: '', label: 'Select Coverage Type' },
                { value: 'comprehensive', label: 'Comprehensive' },
                { value: 'third-party', label: 'Third Party Only' },
                { value: 'zero-dep', label: 'Zero Depreciation' }
              ]}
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
            placeholder="Tell us about your specific bike insurance needs, any questions, or special requirements..."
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
                Get Expert Bike Insurance Consultation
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
