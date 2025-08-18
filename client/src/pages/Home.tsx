import { Link } from "wouter";
import CalculatorCard from "../components/CalculatorCard";
import { CreditCard, TrendingUp, Home, User, Car, Building } from "lucide-react";

const HomePage = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Hero Section */}
      <div className="text-center py-16 sm:py-24">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-gray-900 mb-6">
          Smart Financial <span className="text-primary">Calculators</span> for India
        </h1>
        <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto mb-8 leading-relaxed">
          Free Loan EMI Calculator for all Indian Banks and SIP Calculator for Mutual Funds. 
          Calculate EMI, compare loans, and plan your investments with precision.
        </p>
        <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-6">
          <Link 
            href="/emi-calculator"
            className="px-8 py-4 bg-primary text-white font-semibold rounded-xl shadow-lg hover:bg-emerald-600 transition duration-300 transform hover:scale-105 hover:shadow-xl"
          >
            Calculate Your EMI
          </Link>
          <Link 
            href="/sip-calculator"
            className="px-8 py-4 bg-secondary text-white font-semibold rounded-xl shadow-lg hover:bg-indigo-600 transition duration-300 transform hover:scale-105 hover:shadow-xl"
          >
            Plan Your SIP
          </Link>
        </div>
      </div>

      {/* Features Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 py-12">
        <div className="text-center p-6">
          <div className="w-16 h-16 bg-primary bg-opacity-10 rounded-xl flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z"></path>
            </svg>
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">Precise Calculations</h3>
          <p className="text-gray-600">Get accurate EMI and SIP calculations with real-time updates and comprehensive breakdowns.</p>
        </div>
        <div className="text-center p-6">
          <div className="w-16 h-16 bg-secondary bg-opacity-10 rounded-xl flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"></path>
            </svg>
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">Mobile Optimized</h3>
          <p className="text-gray-600">Calculate on-the-go with our responsive design that works perfectly on all devices.</p>
        </div>
        <div className="text-center p-6">
          <div className="w-16 h-16 bg-primary bg-opacity-10 rounded-xl flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
            </svg>
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">Secure & Free</h3>
          <p className="text-gray-600">100% free to use with no hidden charges. Your data stays private and secure.</p>
        </div>
      </div>

      {/* Calculator Cards Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 py-12">
        <CalculatorCard
          title="Loan EMI Calculator"
          description="Calculate monthly EMI for home loans, car loans, and personal loans from any Indian bank."
          href="/emi-calculator"
          buttonText="Calculate Now"
          buttonColor="primary"
          feature="Instant Results"
          icon={<CreditCard className="w-6 h-6 text-primary" />}
        />
        <CalculatorCard
          title="SIP Calculator"
          description="Estimate maturity amount of your SIP investments and plan for future financial goals."
          href="/sip-calculator"
          buttonText="Calculate Now"
          buttonColor="secondary"
          feature="Visual Charts"
          icon={<TrendingUp className="w-6 h-6 text-secondary" />}
        />
      </div>
      
      {/* Loan Types Section */}
      <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-200 my-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Calculate EMI for All Loan Types</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <Link 
            href="/loan/home-loan"
            className="text-center p-6 rounded-xl border border-gray-100 hover:border-primary hover:shadow-md transition-all duration-300 cursor-pointer"
          >
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Home className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Home Loan</h3>
            <p className="text-sm text-gray-600">Calculate EMI for your dream home purchase</p>
          </Link>
          
          <Link 
            href="/loan/personal-loan"
            className="text-center p-6 rounded-xl border border-gray-100 hover:border-primary hover:shadow-md transition-all duration-300 cursor-pointer"
          >
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <User className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Personal Loan</h3>
            <p className="text-sm text-gray-600">Quick calculation for personal financing needs</p>
          </Link>
          
          <Link 
            href="/loan/vehicle-loan"
            className="text-center p-6 rounded-xl border border-gray-100 hover:border-primary hover:shadow-md transition-all duration-300 cursor-pointer"
          >
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Car className="w-8 h-8 text-purple-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Vehicle Loan</h3>
            <p className="text-sm text-gray-600">Car, bike, and commercial vehicle EMI</p>
          </Link>
          
          <Link 
            href="/loan/business-loan"
            className="text-center p-6 rounded-xl border border-gray-100 hover:border-primary hover:shadow-md transition-all duration-300 cursor-pointer"
          >
            <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Building className="w-8 h-8 text-orange-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Business Loan</h3>
            <p className="text-sm text-gray-600">Fund your business growth and expansion</p>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
