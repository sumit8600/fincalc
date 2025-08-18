import { Link } from "wouter";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-12 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="text-2xl font-bold mb-4">FinCalc</div>
            <p className="text-gray-400 mb-4">
              Your trusted partner for financial calculations. Calculate EMI, plan SIP investments, 
              and make informed financial decisions.
            </p>
            <div className="text-sm text-gray-500">© 2024 FinCalc. All rights reserved.</div>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Calculators</h3>
            <ul className="space-y-2 text-gray-400">
              <li>
                <Link href="/emi-calculator" className="hover:text-white transition duration-150">
                  EMI Calculator
                </Link>
              </li>
              <li>
                <Link href="/sip-calculator" className="hover:text-white transition duration-150">
                  SIP Calculator
                </Link>
              </li>
              <li>
                <Link href="/loan/home-loan" className="hover:text-white transition duration-150">
                  Home Loan
                </Link>
              </li>
              <li>
                <Link href="/loan/personal-loan" className="hover:text-white transition duration-150">
                  Personal Loan
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Resources</h3>
            <ul className="space-y-2 text-gray-400">
              <li>
                <Link href="/blog" className="hover:text-white transition duration-150">
                  Blog
                </Link>
              </li>
              <li>
                <a href="#" className="hover:text-white transition duration-150">
                  Financial Tips
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition duration-150">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition duration-150">
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
