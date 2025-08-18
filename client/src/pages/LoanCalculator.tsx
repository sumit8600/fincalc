import { useState } from "react";
import { useRoute } from "wouter";
import { useEMICalculator, formatCurrency } from "../hooks/useCalculator";
import FAQSection from "../components/FAQSection";

const loanData = {
  'home-loan': {
    title: 'Home Loan EMI Calculator',
    description: 'Calculate your home loan EMI and plan your dream home purchase. Get accurate monthly installment calculations with detailed breakdown.',
    faqs: [
      {
        question: 'What documents are required for a home loan?',
        answer: 'You need identity proof, address proof, income proof (salary slips, ITR), bank statements, property documents, and employment verification.'
      },
      {
        question: 'What is the maximum loan amount I can get?',
        answer: 'Most banks offer up to 80-90% of property value as loan amount. The exact amount depends on your income, credit score, and repayment capacity.'
      }
    ]
  },
  'personal-loan': {
    title: 'Personal Loan EMI Calculator',
    description: 'Calculate your personal loan EMI for any financial need. Quick approval and flexible repayment options available.',
    faqs: [
      {
        question: 'What is the maximum tenure for a personal loan?',
        answer: 'Personal loans typically have a tenure ranging from 1 to 5 years, depending on the bank and loan amount.'
      },
      {
        question: 'Is collateral required for personal loans?',
        answer: 'No, personal loans are unsecured loans that don\'t require any collateral or security.'
      }
    ]
  },
  'vehicle-loan': {
    title: 'Vehicle Loan EMI Calculator',
    description: 'Calculate EMI for car loans, bike loans, and commercial vehicle financing. Get the best rates for your vehicle purchase.',
    faqs: [
      {
        question: 'What is the typical down payment for vehicle loans?',
        answer: 'For new vehicles, you typically need to pay 10-20% as down payment. For used vehicles, it can be 25-30%.'
      },
      {
        question: 'Can I get a loan for a used vehicle?',
        answer: 'Yes, most banks offer loans for used vehicles, though the interest rates may be slightly higher than new vehicle loans.'
      }
    ]
  },
  'business-loan': {
    title: 'Business Loan EMI Calculator',
    description: 'Calculate business loan EMI for your entrepreneurial ventures. Fund your business growth with competitive interest rates.',
    faqs: [
      {
        question: 'What business documents are required?',
        answer: 'You need business registration documents, GST returns, ITR, bank statements, business plan, and financial statements.'
      },
      {
        question: 'What is the typical interest rate for business loans?',
        answer: 'Business loan interest rates typically range from 10% to 20% per annum, depending on your business profile and credit history.'
      }
    ]
  }
};

const LoanCalculator = () => {
  const [, params] = useRoute("/loan/:loanType");
  const loanType = params?.loanType as keyof typeof loanData;
  const { result, calculateEMI } = useEMICalculator();
  
  const [loanAmount, setLoanAmount] = useState("");
  const [interestRate, setInterestRate] = useState("");
  const [tenure, setTenure] = useState("");
  const [tenureUnit, setTenureUnit] = useState<'years' | 'months'>('years');

  const handleCalculate = () => {
    const amount = parseFloat(loanAmount);
    const rate = parseFloat(interestRate);
    const period = parseFloat(tenure);

    if (!amount || !rate || !period) {
      alert('Please fill in all the fields');
      return;
    }

    calculateEMI(amount, rate, period, tenureUnit);
  };

  if (!loanType || !loanData[loanType]) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900">Loan type not found</h1>
        </div>
      </div>
    );
  }

  const data = loanData[loanType];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 md:p-10 mb-8 border border-gray-200">
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">{data.title}</h1>
        <p className="text-lg text-gray-600 mb-8">{data.description}</p>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div>
              <label htmlFor="loan-amount" className="block text-gray-700 font-semibold mb-2">
                Loan Amount (₹)
              </label>
              <input 
                type="number" 
                id="loan-amount" 
                placeholder="e.g., 500000"
                value={loanAmount}
                onChange={(e) => setLoanAmount(e.target.value)}
                className="w-full p-4 text-lg rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent transition duration-300 bg-gray-50 focus:bg-white"
              />
            </div>
            <div>
              <label htmlFor="interest-rate" className="block text-gray-700 font-semibold mb-2">
                Interest Rate (%)
              </label>
              <input 
                type="number" 
                id="interest-rate" 
                placeholder="e.g., 8.5" 
                step="0.1"
                value={interestRate}
                onChange={(e) => setInterestRate(e.target.value)}
                className="w-full p-4 text-lg rounded-xl border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent transition duration-300 bg-gray-50 focus:bg-white"
              />
            </div>
            <div>
              <label htmlFor="tenure" className="block text-gray-700 font-semibold mb-2">
                Loan Tenure
              </label>
              <div className="flex rounded-xl border border-gray-300 bg-gray-50 focus-within:bg-white focus-within:ring-2 focus-within:ring-primary transition duration-300">
                <input 
                  type="number" 
                  id="tenure" 
                  placeholder="e.g., 10"
                  value={tenure}
                  onChange={(e) => setTenure(e.target.value)}
                  className="flex-1 p-4 text-lg rounded-l-xl border-none focus:ring-0 bg-transparent"
                />
                <select 
                  value={tenureUnit}
                  onChange={(e) => setTenureUnit(e.target.value as 'years' | 'months')}
                  className="p-4 bg-transparent border-l border-gray-300 rounded-r-xl text-gray-700 font-medium"
                >
                  <option value="years">Years</option>
                  <option value="months">Months</option>
                </select>
              </div>
            </div>
            <button 
              onClick={handleCalculate}
              className="w-full px-6 py-4 bg-primary text-white font-semibold text-lg rounded-xl shadow-lg hover:bg-emerald-600 transition duration-300 transform hover:scale-105"
            >
              Calculate EMI
            </button>
          </div>

          <div className="space-y-6">
            <div className="space-y-4">
              <div className="bg-gradient-to-r from-primary to-emerald-600 text-white p-6 rounded-xl shadow-lg">
                <h3 className="text-sm font-semibold mb-2 opacity-90 uppercase tracking-wide">Monthly EMI</h3>
                <p className="text-3xl font-bold">
                  {result ? formatCurrency(result.emi) : '₹ 0'}
                </p>
              </div>
              <div className="bg-gray-50 p-6 rounded-xl border border-gray-200">
                <h3 className="text-sm font-semibold text-gray-500 mb-2 uppercase tracking-wide">
                  Total Interest Payable
                </h3>
                <p className="text-2xl font-bold text-gray-900">
                  {result ? formatCurrency(result.totalInterest) : '₹ 0'}
                </p>
              </div>
              <div className="bg-gray-50 p-6 rounded-xl border border-gray-200">
                <h3 className="text-sm font-semibold text-gray-500 mb-2 uppercase tracking-wide">
                  Total Amount Payable
                </h3>
                <p className="text-2xl font-bold text-gray-900">
                  {result ? formatCurrency(result.totalPayable) : '₹ 0'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <FAQSection faqs={data.faqs} />
    </div>
  );
};

export default LoanCalculator;
