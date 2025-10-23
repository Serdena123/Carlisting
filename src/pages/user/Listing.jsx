import React, { useState } from 'react';
import PrimaryButton from '../../components/ui/PrimaryButton';

const Listing = ({ onOrder, onBack }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const carsPerPage = 6;

  const cars = [
    {
      id: 1,
      model: "Honda Civic Turbo",
      image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
      description: "Sporty compact sedan with turbocharged engine and advanced safety features.",
      price: "$25,500",
      category: "sedan",
      features: ["Turbo Engine", "LED Headlights", "Apple CarPlay", "Safety Sense"],
      rating: 4.8,
      year: 2024,
      mileage: "32 MPG",
      transmission: "CVT"
    },
    {
      id: 2,
      model: "Toyota Camry Hybrid",
      image: "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1469&q=80",
      description: "Fuel-efficient midsize sedan with premium interior and smooth hybrid drive.",
      price: "$31,200",
      category: "sedan",
      features: ["Hybrid", "Leather Seats", "Sunroof", "JBL Audio"],
      rating: 4.7,
      year: 2024,
      mileage: "52 MPG",
      transmission: "eCVT"
    },
    {
      id: 3,
      model: "Ford Mustang GT",
      image: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
      description: "Iconic American muscle car with 5.0L V8 engine and aggressive styling.",
      price: "$42,800",
      category: "sports",
      features: ["5.0L V8", "Sport Suspension", "Premium Sound", "Track Apps"],
      rating: 4.9,
      year: 2024,
      mileage: "18 MPG",
      transmission: "10-Speed Auto"
    },
    {
      id: 4,
      model: "BMW 3 Series",
      image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
      description: "Luxury sports sedan with precision handling and premium technology.",
      price: "$45,500",
      category: "luxury",
      features: ["M Sport Package", "Heated Seats", "Head-Up Display", "Parking Assist"],
      rating: 4.8,
      year: 2024,
      mileage: "30 MPG",
      transmission: "8-Speed Auto"
    },
    {
      id: 5,
      model: "Audi A4 Quattro",
      image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
      description: "Sophisticated luxury compact with legendary quattro all-wheel drive.",
      price: "$43,900",
      category: "luxury",
      features: ["Quattro AWD", "Virtual Cockpit", "Bang & Olufsen", "Driver Assistance"],
      rating: 4.7,
      year: 2024,
      mileage: "29 MPG",
      transmission: "7-Speed Auto"
    },
    {
      id: 6,
      model: "Mercedes C-Class",
      image: "https://images.unsplash.com/photo-1617814076662-1c5ca6cfa317?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
      description: "Elegant luxury sedan with cutting-edge technology and premium comfort.",
      price: "$48,200",
      category: "luxury",
      features: ["MBUX System", "Ambient Lighting", "Burmester Audio", "Active Safety"],
      rating: 4.9,
      year: 2024,
      mileage: "28 MPG",
      transmission: "9-Speed Auto"
    },
    {
      id: 7,
      model: "Tesla Model 3",
      image: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1471&q=80",
      description: "All-electric sedan with autopilot and instant acceleration.",
      price: "$44,000",
      category: "electric",
      features: ["Autopilot", "Supercharging", "Glass Roof", "Premium Interior"],
      rating: 4.8,
      year: 2024,
      mileage: "134 MPGe",
      transmission: "Single-Speed"
    },
    {
      id: 8,
      model: "Hyundai Tucson Hybrid",
      image: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
      description: "Modern SUV with hybrid efficiency and spacious, tech-filled interior.",
      price: "$34,800",
      category: "suv",
      features: ["Hybrid AWD", "Panoramic Sunroof", "Smart Sense", "Wireless Charging"],
      rating: 4.6,
      year: 2024,
      mileage: "38 MPG",
      transmission: "6-Speed Auto"
    },
    {
      id: 9,
      model: "Chevrolet Tahoe RST",
      image: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1480&q=80",
      description: "Full-size SUV with powerful V8 and premium towing capabilities.",
      price: "$68,500",
      category: "suv",
      features: ["6.2L V8", "Magnetic Ride", "Premium Package", "Towing Package"],
      rating: 4.7,
      year: 2024,
      mileage: "17 MPG",
      transmission: "10-Speed Auto"
    },
    {
      id: 10,
      model: "Porsche 911 Carrera",
      image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
      description: "Iconic sports car with precision engineering and breathtaking performance.",
      price: "$107,500",
      category: "sports",
      features: ["Turbocharged", "PDK Transmission", "Sport Chrono", "Active Suspension"],
      rating: 4.9,
      year: 2024,
      mileage: "21 MPG",
      transmission: "8-Speed PDK"
    },
    {
      id: 11,
      model: "Lexus RX Hybrid",
      image: "https://images.unsplash.com/photo-1563720223485-41b7d82c50e1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
      description: "Luxury SUV with hybrid efficiency and exceptional comfort.",
      price: "$52,300",
      category: "luxury",
      features: ["Hybrid AWD", "Mark Levinson Audio", "Panoramic View", "Heated Seats"],
      rating: 4.7,
      year: 2024,
      mileage: "31 MPG",
      transmission: "eCVT"
    },
    {
      id: 12,
      model: "Ford F-150 Lightning",
      image: "https://images.unsplash.com/photo-1621330396175-af85572af581?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80",
      description: "All-electric pickup with incredible power and advanced technology.",
      price: "$56,000",
      category: "electric",
      features: ["Electric AWD", "Mega Power Frunk", "Pro Power Onboard", "BlueCruise"],
      rating: 4.8,
      year: 2024,
      mileage: "70 MPGe",
      transmission: "Single-Speed"
    }
  ];

  const categories = [
    { id: 'all', name: 'All Vehicles', icon: '🚗' },
    { id: 'sedan', name: 'Sedans', icon: '🚙' },
    { id: 'suv', name: 'SUVs', icon: '🚘' },
    { id: 'sports', name: 'Sports', icon: '🏎️' },
    { id: 'luxury', name: 'Luxury', icon: '💎' },
    { id: 'electric', name: 'Electric', icon: '⚡' }
  ];

  const filteredCars = cars.filter(car => {
    const matchesSearch = car.model.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || car.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const indexOfLastCar = currentPage * carsPerPage;
  const indexOfFirstCar = indexOfLastCar - carsPerPage;
  const currentCars = filteredCars.slice(indexOfFirstCar, indexOfLastCar);
  const totalPages = Math.ceil(filteredCars.length / carsPerPage);

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-amber-100 overflow-hidden">
      {/* Header */}
      <nav className="bg-white/80 backdrop-blur-md shadow-lg py-4 sm:py-6 px-4 sm:px-6 sticky top-0 z-40 border-b border-amber-200">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-4">
          <button 
            onClick={onBack}
            className="flex items-center gap-2 text-amber-700 hover:text-amber-800 font-semibold transition-colors group w-full sm:w-auto justify-center sm:justify-start"
          >
            <span className="group-hover:-translate-x-1 transition-transform">←</span>
            Back to Home
          </button>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 text-center bg-gradient-to-r from-amber-700 to-brown-800 bg-clip-text text-transparent order-first sm:order-none">
            Premium Vehicle Collection
          </h1>
          <div className="text-base sm:text-lg text-amber-700 font-medium bg-amber-100 px-3 sm:px-4 py-2 rounded-full w-full sm:w-auto text-center border border-amber-300">
            {filteredCars.length} Vehicles Available
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {/* Search and Filter Section */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg p-4 sm:p-6 mb-6 sm:mb-8 border border-amber-100">
          <div className="flex flex-col lg:flex-row gap-4 sm:gap-6 items-center justify-between">
            <div className="w-full lg:w-auto relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <span className="text-amber-600">🔍</span>
              </div>
              <input
                type="text"
                placeholder="Search vehicles by model..."
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full lg:w-80 pl-10 pr-4 py-3 border border-amber-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent bg-white text-gray-900 placeholder-amber-500 shadow-sm"
              />
            </div>
            
            <div className="flex flex-wrap gap-2 justify-center">
              {categories.map(category => (
                <button
                  key={category.id}
                  onClick={() => {
                    setSelectedCategory(category.id);
                    setCurrentPage(1);
                  }}
                  className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-full font-medium transition-all duration-300 text-sm sm:text-base ${
                    selectedCategory === category.id
                      ? 'bg-gradient-to-r from-amber-600 to-brown-700 text-white shadow-lg transform scale-105'
                      : 'bg-amber-50 text-amber-700 hover:bg-amber-100 border border-amber-300'
                  }`}
                >
                  <span>{category.icon}</span>
                  <span className="hidden sm:inline">{category.name}</span>
                  <span className="sm:hidden">{category.name.split(' ')[0]}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Car Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-8 mb-8 sm:mb-12">
          {currentCars.map(car => (
            <div key={car.id} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-500 group border border-amber-100 hover:border-amber-300">
              <div className="relative overflow-hidden">
                <img
                  src={car.image}
                  alt={car.model}
                  className="w-full h-48 sm:h-56 object-cover group-hover:scale-110 transition-transform duration-500"
                  onError={(e) => {
                    e.target.src = "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80";
                  }}
                />
                <div className="absolute top-3 right-3 bg-gradient-to-r from-amber-600 to-brown-700 text-white px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-semibold shadow-lg">
                  {car.category.toUpperCase()}
                </div>
                <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-gray-900 px-2 py-1 rounded-full text-xs sm:text-sm font-semibold border border-amber-200">
                  {car.year}
                </div>
                <div className="absolute bottom-3 left-3 flex items-center gap-1 bg-black/70 text-white px-2 py-1 rounded-full">
                  <span className="text-yellow-400">⭐</span>
                  <span className="text-xs sm:text-sm font-semibold">{car.rating}</span>
                </div>
              </div>
              
              <div className="p-4 sm:p-6">
                <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2 group-hover:text-amber-700 transition-colors">
                  {car.model}
                </h3>
                <p className="text-gray-700 mb-4 leading-relaxed text-sm sm:text-base">{car.description}</p>
                
                {/* Additional Specs */}
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div className="text-center bg-amber-50 rounded-lg p-2 border border-amber-200">
                    <div className="text-xs text-amber-700">Fuel Economy</div>
                    <div className="text-sm font-semibold text-amber-800">{car.mileage}</div>
                  </div>
                  <div className="text-center bg-amber-50 rounded-lg p-2 border border-amber-200">
                    <div className="text-xs text-amber-700">Transmission</div>
                    <div className="text-sm font-semibold text-amber-800">{car.transmission}</div>
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {car.features.slice(0, 3).map((feature, index) => (
                    <span key={index} className="bg-amber-100 text-amber-800 px-2 sm:px-3 py-1 rounded-full text-xs border border-amber-300">
                      {feature}
                    </span>
                  ))}
                  {car.features.length > 3 && (
                    <span className="bg-gray-100 text-gray-600 px-2 sm:px-3 py-1 rounded-full text-xs border border-gray-300">
                      +{car.features.length - 3} more
                    </span>
                  )}
                </div>
                
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                  <div>
                    <div className="text-xl sm:text-2xl font-bold text-amber-700">{car.price}</div>
                    <div className="text-xs sm:text-sm text-gray-600">Starting Price</div>
                  </div>
                  <PrimaryButton 
                    label="Order Now" 
                    onClick={() => onOrder(car)}
                    type="primary"
                    size="medium"
                    className="w-full sm:w-auto"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* No Results Message */}
        {currentCars.length === 0 && (
          <div className="text-center py-12 sm:py-16 bg-white rounded-2xl shadow-lg border border-amber-200">
            <div className="text-5xl sm:text-6xl mb-4">🚗</div>
            <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">No vehicles found</h3>
            <p className="text-gray-700 mb-4 text-sm sm:text-base">Try adjusting your search or filter criteria</p>
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedCategory('all');
              }}
              className="text-amber-700 hover:text-amber-800 font-semibold text-sm sm:text-base"
            >
              Clear all filters
            </button>
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex flex-wrap justify-center gap-2">
            <button
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="px-3 sm:px-4 py-2 border border-amber-300 rounded-lg disabled:opacity-50 hover:bg-amber-50 transition-colors font-medium flex items-center gap-2 text-sm sm:text-base text-amber-700"
            >
              ← Previous
            </button>
            
            {[...Array(totalPages)].map((_, index) => (
              <button
                key={index + 1}
                onClick={() => setCurrentPage(index + 1)}
                className={`px-3 sm:px-4 py-2 rounded-lg font-medium transition-all text-sm sm:text-base ${
                  currentPage === index + 1
                    ? 'bg-gradient-to-r from-amber-600 to-brown-700 text-white shadow-lg'
                    : 'border border-amber-300 hover:bg-amber-50 text-amber-700'
                }`}
              >
                {index + 1}
              </button>
            ))}
            
            <button
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="px-3 sm:px-4 py-2 border border-amber-300 rounded-lg disabled:opacity-50 hover:bg-amber-50 transition-colors font-medium flex items-center gap-2 text-sm sm:text-base text-amber-700"
            >
              Next →
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Listing;