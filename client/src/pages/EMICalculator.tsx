import { useState } from "react";
import { useEMICalculator, formatCurrency } from "../hooks/useCalculator";
import FAQSection from "../components/FAQSection";

const EMICalculator = () => {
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

  const faqs = [
    {
      question: "What is EMI and how is it calculated?",
      answer: "EMI (Equated Monthly Installment) is the fixed amount you pay every month to repay your loan. It's calculated using the formula: EMI = [P x R x (1+R)^N] / [(1+R)^N-1], where P is principal, R is monthly interest rate, and N is number of months."
    },
    {
      question: "Can I prepay my loan to reduce EMI?",
      answer: "Yes, most loans allow prepayment. You can either reduce your EMI amount or loan tenure. Prepayment helps save on interest costs significantly over the loan duration."
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 md:p-10 mb-8 border border-gray-200">
        <div className="text-center mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">EMI Calculator</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Calculate your monthly EMI, total interest, and total amount payable for any loan. 
            Get instant results with detailed breakdowns.
          </p>
        </div>
        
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
                Interest Rate (% per annum)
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

      <FAQSection faqs={faqs} />
    </div>
  );
};

export default EMICalculator;
