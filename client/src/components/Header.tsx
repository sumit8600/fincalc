import { useState } from "react";
import { Link, useLocation } from "wouter";
import { ChevronDown } from "lucide-react";

const Header = () => {
  const [location] = useLocation();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold text-gray-900 tracking-tight">
          FinCalc
        </Link>
        <div className="flex items-center space-x-6">
          {/* Loan Dropdown Menu */}
          <div 
            className="relative group"
            onMouseEnter={() => setIsDropdownOpen(true)}
            onMouseLeave={() => setIsDropdownOpen(false)}
          >
            <button className="text-gray-600 hover:text-primary transition duration-300 inline-flex items-center font-medium">
              Loans
              <ChevronDown className="ml-1 h-5 w-5 text-gray-400 group-hover:text-primary transition duration-300" />
            </button>
            {isDropdownOpen && (
              <div className="absolute z-10 bg-white shadow-lg rounded-md mt-2 py-1 w-48 border border-gray-100">
                <Link 
                  href="/loan/home-loan" 
                  className="block px-4 py-2 text-gray-700 hover:bg-gray-100 transition duration-150"
                >
                  Home Loan
                </Link>
                <Link 
                  href="/loan/personal-loan" 
                  className="block px-4 py-2 text-gray-700 hover:bg-gray-100 transition duration-150"
                >
                  Personal Loan
                </Link>
                <Link 
                  href="/loan/vehicle-loan" 
                  className="block px-4 py-2 text-gray-700 hover:bg-gray-100 transition duration-150"
                >
                  Vehicle Loan
                </Link>
                <Link 
                  href="/loan/business-loan" 
                  className="block px-4 py-2 text-gray-700 hover:bg-gray-100 transition duration-150"
                >
                  Business Loan
                </Link>
              </div>
            )}
          </div>

          <Link 
            href="/emi-calculator" 
            className={`text-gray-600 hover:text-primary transition duration-300 font-medium ${
              location === '/emi-calculator' ? 'text-primary' : ''
            }`}
          >
            EMI Calculator
          </Link>
          <Link 
            href="/sip-calculator" 
            className={`text-gray-600 hover:text-primary transition duration-300 font-medium ${
              location === '/sip-calculator' ? 'text-primary' : ''
            }`}
          >
            SIP Calculator
          </Link>
          <Link 
            href="/blog" 
            className={`text-gray-600 hover:text-primary transition duration-300 font-medium ${
              location === '/blog' ? 'text-primary' : ''
            }`}
          >
            Blog
          </Link>
        </div>
      </nav>
    </header>
  );
};

export default Header;
