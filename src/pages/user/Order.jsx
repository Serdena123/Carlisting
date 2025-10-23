import React, { useState } from 'react';
import PrimaryButton from '../../components/ui/PrimaryButton';

const Order = ({ car, onBack }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    carModel: car?.model || '',
    color: 'white',
    paymentMethod: 'credit',
    testDrive: 'yes',
    tradeIn: 'no',
    financing: 'yes'
  });

  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (currentStep < 3) {
      nextStep();
      return;
    }
    
    // Final submission
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      alert(`🎉 Order submitted successfully for ${formData.carModel}!\n\nWe will contact you within 24 hours at ${formData.email} to confirm your order and schedule delivery.`);
      setIsSubmitting(false);
      onBack();
    }, 2000);
  };

  const nextStep = () => setCurrentStep(prev => Math.min(prev + 1, 3));
  const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 1));

  const colors = [
    { value: 'white', name: 'Pearl White', class: 'bg-white border-2 border-gray-300' },
    { value: 'black', name: 'Midnight Black', class: 'bg-gray-900' },
    { value: 'brown', name: 'Chestnut Brown', class: 'bg-amber-800' },
    { value: 'red', name: 'Burgundy Red', class: 'bg-red-700' },
    { value: 'silver', name: 'Metallic Silver', class: 'bg-gray-300' },
    { value: 'gray', name: 'Graphite Gray', class: 'bg-gray-500' }
  ];

  const carModels = [
    "Honda Civic Turbo",
    "Toyota Camry Hybrid", 
    "Ford Mustang GT",
    "BMW 3 Series",
    "Audi A4 Quattro",
    "Mercedes C-Class",
    "Tesla Model 3",
    "Hyundai Tucson Hybrid",
    "Chevrolet Tahoe RST",
    "Porsche 911 Carrera",
    "Lexus RX Hybrid",
    "Ford F-150 Lightning"
  ];

  const steps = [
    { number: 1, title: 'Personal Info' },
    { number: 2, title: 'Vehicle Details' },
    { number: 3, title: 'Review & Submit' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-amber-100 py-4 sm:py-8 px-4 sm:px-6">
      {/* Header - CENTERED */}
      <div className="max-w-6xl mx-auto">
        <nav className="bg-white/90 backdrop-blur-md shadow-lg rounded-2xl py-4 sm:py-6 px-6 mb-6 sm:mb-8 border border-amber-200 w-full">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 w-full">
            <button 
              onClick={onBack}
              className="flex items-center gap-2 text-amber-800 hover:text-amber-900 font-semibold transition-colors group text-sm sm:text-base order-2 sm:order-1"
            >
              <span className="group-hover:-translate-x-1 transition-transform">←</span>
              Back to Cars
            </button>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 bg-gradient-to-r from-amber-700 to-amber-900 bg-clip-text text-transparent text-center order-1 sm:order-2">
              Place Your Order
            </h1>
            <div className="w-20 sm:w-24 order-3 sm:order-3 opacity-0 sm:opacity-100"></div>
          </div>
        </nav>

        <div className="max-w-4xl mx-auto w-full">
          {/* Progress Steps - IMPROVED BROWN & CENTERED */}
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg p-6 mb-8 border border-amber-200 w-full">
            <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-8">
              {steps.map((step, index) => (
                <div key={step.number} className="flex items-center">
                  <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 font-semibold transition-all duration-300 ${
                    currentStep >= step.number
                      ? 'bg-gradient-to-r from-amber-600 to-amber-800 text-white border-transparent shadow-lg'
                      : 'bg-amber-100 text-amber-800 border-amber-300'
                  }`}>
                    {step.number}
                  </div>
                  <span className={`ml-3 font-medium text-base ${
                    currentStep >= step.number ? 'text-amber-900 font-semibold' : 'text-amber-700'
                  }`}>
                    {step.title}
                  </span>
                  {index < steps.length - 1 && (
                    <div className={`hidden sm:block w-16 h-1 mx-6 transition-all duration-300 ${
                      currentStep > step.number ? 'bg-gradient-to-r from-amber-500 to-amber-700' : 'bg-amber-200'
                    }`}></div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Selected Vehicle Banner - IMPROVED BROWN */}
          {car && (
            <div className="bg-gradient-to-r from-amber-700 to-amber-900 text-white rounded-2xl p-6 mb-8 shadow-xl w-full">
              <div className="flex flex-col sm:flex-row items-center justify-between text-center sm:text-left w-full">
                <div className="mb-4 sm:mb-0">
                  <h3 className="text-xl font-semibold mb-2">Selected Vehicle</h3>
                  <p className="text-amber-100 text-lg">{car.model}</p>
                </div>
                <div className="text-center sm:text-right">
                  <div className="text-2xl sm:text-3xl font-bold">{car.price}</div>
                  <div className="text-amber-200 text-sm">Starting Price</div>
                </div>
              </div>
            </div>
          )}
          
          {/* Main Form Container - CENTERED */}
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg p-6 sm:p-8 border border-amber-200 w-full mx-auto">
            <h2 className="text-2xl sm:text-3xl font-bold text-amber-900 mb-8 text-center w-full">Vehicle Order Form</h2>
            
            <form onSubmit={handleSubmit} className="space-y-8 w-full">
              {/* Step 1: Personal Information */}
              {currentStep === 1 && (
                <div className="space-y-6 w-full">
                  <h3 className="text-xl sm:text-2xl font-semibold text-amber-800 mb-6 text-center">Personal Information</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
                    <div className="w-full">
                      <label className="block text-sm font-semibold text-amber-800 mb-3 text-center md:text-left">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-amber-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all bg-white text-amber-900 placeholder-amber-600 shadow-sm text-center md:text-left"
                        placeholder="Enter your full name"
                      />
                    </div>
                    
                    <div className="w-full">
                      <label className="block text-sm font-semibold text-amber-800 mb-3 text-center md:text-left">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-amber-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all bg-white text-amber-900 placeholder-amber-600 shadow-sm text-center md:text-left"
                        placeholder="Enter your email"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
                    <div className="w-full">
                      <label className="block text-sm font-semibold text-amber-800 mb-3 text-center md:text-left">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-amber-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all bg-white text-amber-900 placeholder-amber-600 shadow-sm text-center md:text-left"
                        placeholder="Enter your phone number"
                      />
                    </div>
                    
                    <div className="w-full">
                      <label className="block text-sm font-semibold text-amber-800 mb-3 text-center md:text-left">
                        Schedule Test Drive *
                      </label>
                      <select
                        name="testDrive"
                        value={formData.testDrive}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-amber-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all bg-white text-amber-900 shadow-sm text-center md:text-left"
                      >
                        <option value="yes">Yes, I'd like a test drive</option>
                        <option value="no">No, purchase only</option>
                      </select>
                    </div>
                  </div>

                  <div className="w-full">
                    <label className="block text-sm font-semibold text-amber-800 mb-3 text-center md:text-left">
                      Delivery Address *
                    </label>
                    <textarea
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                      required
                      rows="3"
                      className="w-full px-4 py-3 border border-amber-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all bg-white text-amber-900 placeholder-amber-600 shadow-sm text-center md:text-left"
                      placeholder="Enter your complete address"
                    />
                  </div>
                </div>
              )}

              {/* Step 2: Vehicle Details */}
              {currentStep === 2 && (
                <div className="space-y-6 w-full">
                  <h3 className="text-xl sm:text-2xl font-semibold text-amber-800 mb-6 text-center">Vehicle Configuration</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
                    <div className="w-full">
                      <label className="block text-sm font-semibold text-amber-800 mb-3 text-center md:text-left">
                        Car Model *
                      </label>
                      <select
                        name="carModel"
                        value={formData.carModel}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-amber-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all bg-white text-amber-900 shadow-sm text-center md:text-left"
                      >
                        <option value="">Select a car model</option>
                        {carModels.map(model => (
                          <option key={model} value={model}>{model}</option>
                        ))}
                      </select>
                    </div>
                    
                    <div className="w-full">
                      <label className="block text-sm font-semibold text-amber-800 mb-3 text-center md:text-left">
                        Trade-In Vehicle
                      </label>
                      <select
                        name="tradeIn"
                        value={formData.tradeIn}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-amber-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all bg-white text-amber-900 shadow-sm text-center md:text-left"
                      >
                        <option value="no">No trade-in</option>
                        <option value="yes">Yes, I have a trade-in</option>
                      </select>
                    </div>
                  </div>

                  <div className="w-full">
                    <label className="block text-sm font-semibold text-amber-800 mb-4 text-center">
                      Select Color *
                    </label>
                    <div className="grid grid-cols-3 sm:grid-cols-6 gap-4 justify-center w-full max-w-md mx-auto">
                      {colors.map(color => (
                        <label key={color.value} className="flex flex-col items-center cursor-pointer group w-full">
                          <input
                            type="radio"
                            name="color"
                            value={color.value}
                            checked={formData.color === color.value}
                            onChange={handleChange}
                            className="hidden"
                          />
                          <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full border-2 transition-all ${
                            color.class
                          } ${
                            formData.color === color.value 
                              ? 'border-amber-700 ring-4 ring-amber-500/30 shadow-lg' 
                              : 'border-amber-300 group-hover:border-amber-500'
                          } group-hover:scale-110`}></div>
                          <span className="mt-2 text-xs font-medium text-amber-800 text-center group-hover:text-amber-900 transition-colors">{color.name.split(' ')[0]}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="w-full">
                    <label className="block text-sm font-semibold text-amber-800 mb-3 text-center md:text-left">
                      Financing Options *
                    </label>
                    <select
                      name="financing"
                      value={formData.financing}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-amber-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all bg-white text-amber-900 shadow-sm text-center md:text-left"
                    >
                      <option value="yes">Yes, I need financing</option>
                      <option value="no">No, I'll pay cash</option>
                      <option value="lease">I'm interested in leasing</option>
                    </select>
                  </div>
                </div>
              )}

              {/* Step 3: Review & Submit */}
              {currentStep === 3 && (
                <div className="space-y-6 w-full">
                  <h3 className="text-xl sm:text-2xl font-semibold text-amber-800 mb-6 text-center">Review Your Order</h3>
                  
                  <div className="bg-amber-100 rounded-xl p-6 space-y-6 border border-amber-300 w-full">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full">
                      <div className="text-center sm:text-left">
                        <h4 className="font-semibold text-amber-800 mb-3 text-lg">Personal Info</h4>
                        <p className="text-amber-700 mb-2">{formData.fullName}</p>
                        <p className="text-amber-700 mb-2">{formData.email}</p>
                        <p className="text-amber-700">{formData.phone}</p>
                      </div>
                      <div className="text-center sm:text-left">
                        <h4 className="font-semibold text-amber-800 mb-3 text-lg">Vehicle</h4>
                        <p className="text-amber-700 mb-2">{formData.carModel}</p>
                        <p className="text-amber-700 capitalize">{formData.color} • {formData.testDrive === 'yes' ? 'Test Drive' : 'No Test Drive'}</p>
                      </div>
                    </div>
                    
                    <div className="border-t border-amber-300 pt-4 text-center sm:text-left">
                      <h4 className="font-semibold text-amber-800 mb-3 text-lg">Additional Options</h4>
                      <p className="text-amber-700 mb-2">Trade-in: {formData.tradeIn === 'yes' ? 'Yes' : 'No'}</p>
                      <p className="text-amber-700 mb-2">Financing: {formData.financing}</p>
                      <p className="text-amber-700">Payment Method: {formData.paymentMethod}</p>
                    </div>
                  </div>

                  <div className="w-full">
                    <label className="block text-sm font-semibold text-amber-800 mb-3 text-center md:text-left">
                      Payment Method *
                    </label>
                    <select
                      name="paymentMethod"
                      value={formData.paymentMethod}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-amber-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all bg-white text-amber-900 shadow-sm text-center md:text-left"
                    >
                      <option value="credit">Credit Card</option>
                      <option value="debit">Debit Card</option>
                      <option value="bank">Bank Transfer</option>
                      <option value="cash">Cash on Delivery</option>
                    </select>
                  </div>

                  <div className="bg-amber-200 border border-amber-400 rounded-xl p-4 w-full text-center">
                    <h4 className="font-semibold text-amber-900 mb-3 flex items-center justify-center gap-2 text-lg">
                      <span>📞</span> Next Steps
                    </h4>
                    <p className="text-amber-800 text-sm">
                      After submitting, our sales team will contact you within 24 hours to confirm your order details and schedule delivery.
                    </p>
                  </div>
                </div>
              )}

              {/* Navigation Buttons - CENTERED */}
              <div className="flex flex-col sm:flex-row justify-center items-center pt-6 border-t border-amber-300 gap-4 w-full">
                {currentStep > 1 ? (
                  <button
                    type="button"
                    onClick={prevStep}
                    className="px-8 py-3 border border-amber-400 text-amber-800 rounded-xl hover:bg-amber-100 transition-all font-semibold text-base shadow-sm w-full sm:w-auto hover:scale-105"
                  >
                    ← Previous
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={onBack}
                    className="px-8 py-3 border border-amber-400 text-amber-800 rounded-xl hover:bg-amber-100 transition-all font-semibold text-base shadow-sm w-full sm:w-auto hover:scale-105"
                  >
                    Cancel
                  </button>
                )}
                
                {currentStep < 3 ? (
                  <button
                    type="submit"
                    className="bg-gradient-to-r from-amber-600 to-amber-800 text-white px-8 py-3 rounded-xl hover:shadow-xl hover:scale-105 transition-all duration-300 font-semibold text-base shadow-lg w-full sm:w-auto"
                  >
                    Continue →
                  </button>
                ) : (
                  <div className="w-full sm:w-auto">
                    <PrimaryButton 
                      label={isSubmitting ? "Submitting..." : "Submit Order"} 
                      type="primary"
                      disabled={isSubmitting}
                      size="large"
                      className="w-full sm:w-auto hover:scale-105"
                    />
                  </div>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Order;