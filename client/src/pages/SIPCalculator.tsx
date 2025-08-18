import { useState, useEffect, useRef } from "react";
import { useSIPCalculator, formatCurrency } from "../hooks/useCalculator";

const SIPCalculator = () => {
  const { result, calculateSIP } = useSIPCalculator();
  const [sipAmount, setSipAmount] = useState("");
  const [expectedReturn, setExpectedReturn] = useState("");
  const [investmentPeriod, setInvestmentPeriod] = useState("");
  const chartRef = useRef<HTMLCanvasElement>(null);
  const chartInstanceRef = useRef<any>(null);

  const handleCalculate = () => {
    const amount = parseFloat(sipAmount);
    const returnRate = parseFloat(expectedReturn);
    const period = parseFloat(investmentPeriod);

    if (!amount || !returnRate || !period) {
      alert('Please fill in all the fields');
      return;
    }

    const calculationResult = calculateSIP(amount, returnRate, period);
    createChart(calculationResult.totalInvestment, calculationResult.totalGains);
  };

  const createChart = (investment: number, gains: number) => {
    if (!chartRef.current) return;

    // Destroy existing chart if it exists
    if (chartInstanceRef.current) {
      chartInstanceRef.current.destroy();
    }

    const ctx = chartRef.current.getContext('2d');
    if (!ctx) return;

    // @ts-ignore
    chartInstanceRef.current = new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: ['Total Investment', 'Total Gains'],
        datasets: [{
          data: [investment, gains],
          backgroundColor: ['#4F46E5', '#10B981'],
          borderWidth: 0
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom' as const,
            labels: {
              padding: 20,
              usePointStyle: true,
              font: {
                size: 12
              }
            }
          }
        }
      }
    });
  };

  useEffect(() => {
    return () => {
      if (chartInstanceRef.current) {
        chartInstanceRef.current.destroy();
      }
    };
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 md:p-10 mb-8 border border-gray-200">
        <div className="text-center mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">SIP Calculator</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Calculate the future value of your SIP investments and plan your financial goals 
            with our advanced SIP calculator.
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div>
              <label htmlFor="sip-amount" className="block text-gray-700 font-semibold mb-2">
                Monthly SIP Amount (₹)
              </label>
              <input 
                type="number" 
                id="sip-amount" 
                placeholder="e.g., 5000"
                value={sipAmount}
                onChange={(e) => setSipAmount(e.target.value)}
                className="w-full p-4 text-lg rounded-xl border border-gray-300 focus:ring-2 focus:ring-secondary focus:border-transparent transition duration-300 bg-gray-50 focus:bg-white"
              />
            </div>
            <div>
              <label htmlFor="expected-return" className="block text-gray-700 font-semibold mb-2">
                Expected Annual Return (%)
              </label>
              <input 
                type="number" 
                id="expected-return" 
                placeholder="e.g., 12" 
                step="0.1"
                value={expectedReturn}
                onChange={(e) => setExpectedReturn(e.target.value)}
                className="w-full p-4 text-lg rounded-xl border border-gray-300 focus:ring-2 focus:ring-secondary focus:border-transparent transition duration-300 bg-gray-50 focus:bg-white"
              />
            </div>
            <div>
              <label htmlFor="investment-period" className="block text-gray-700 font-semibold mb-2">
                Investment Period (Years)
              </label>
              <input 
                type="number" 
                id="investment-period" 
                placeholder="e.g., 10"
                value={investmentPeriod}
                onChange={(e) => setInvestmentPeriod(e.target.value)}
                className="w-full p-4 text-lg rounded-xl border border-gray-300 focus:ring-2 focus:ring-secondary focus:border-transparent transition duration-300 bg-gray-50 focus:bg-white"
              />
            </div>
            <button 
              onClick={handleCalculate}
              className="w-full px-6 py-4 bg-secondary text-white font-semibold text-lg rounded-xl shadow-lg hover:bg-indigo-600 transition duration-300 transform hover:scale-105"
            >
              Calculate SIP
            </button>
          </div>

          <div className="space-y-6">
            <div className="space-y-4">
              <div className="bg-gradient-to-r from-secondary to-indigo-600 text-white p-6 rounded-xl shadow-lg">
                <h3 className="text-sm font-semibold mb-2 opacity-90 uppercase tracking-wide">Maturity Amount</h3>
                <p className="text-3xl font-bold">
                  {result ? formatCurrency(result.maturityAmount) : '₹ 0'}
                </p>
              </div>
              <div className="bg-gray-50 p-6 rounded-xl border border-gray-200">
                <h3 className="text-sm font-semibold text-gray-500 mb-2 uppercase tracking-wide">
                  Total Investment
                </h3>
                <p className="text-2xl font-bold text-gray-900">
                  {result ? formatCurrency(result.totalInvestment) : '₹ 0'}
                </p>
              </div>
              <div className="bg-gray-50 p-6 rounded-xl border border-gray-200">
                <h3 className="text-sm font-semibold text-gray-500 mb-2 uppercase tracking-wide">
                  Total Gains
                </h3>
                <p className="text-2xl font-bold text-primary">
                  {result ? formatCurrency(result.totalGains) : '₹ 0'}
                </p>
              </div>
            </div>

            <div className="bg-gray-50 p-6 rounded-xl border border-gray-200">
              <canvas ref={chartRef} width="400" height="200"></canvas>
            </div>
          </div>
        </div>
      </div>

      {/* SIP Benefits Section */}
      <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 md:p-10 border border-gray-200">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Benefits of SIP Investment</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex items-start space-x-4">
            <div className="w-10 h-10 bg-secondary bg-opacity-10 rounded-full flex items-center justify-center flex-shrink-0">
              <svg className="w-5 h-5 text-secondary" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path>
              </svg>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-1">Rupee Cost Averaging</h3>
              <p className="text-gray-600">SIP helps average out market volatility by investing fixed amounts regularly.</p>
            </div>
          </div>
          
          <div className="flex items-start space-x-4">
            <div className="w-10 h-10 bg-secondary bg-opacity-10 rounded-full flex items-center justify-center flex-shrink-0">
              <svg className="w-5 h-5 text-secondary" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path>
              </svg>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-1">Power of Compounding</h3>
              <p className="text-gray-600">Long-term SIP investments benefit from the compounding effect on returns.</p>
            </div>
          </div>
          
          <div className="flex items-start space-x-4">
            <div className="w-10 h-10 bg-secondary bg-opacity-10 rounded-full flex items-center justify-center flex-shrink-0">
              <svg className="w-5 h-5 text-secondary" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path>
              </svg>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-1">Flexible Investment</h3>
              <p className="text-gray-600">Start with as low as ₹500 per month and increase as your income grows.</p>
            </div>
          </div>
          
          <div className="flex items-start space-x-4">
            <div className="w-10 h-10 bg-secondary bg-opacity-10 rounded-full flex items-center justify-center flex-shrink-0">
              <svg className="w-5 h-5 text-secondary" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path>
              </svg>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-1">Disciplined Investing</h3>
              <p className="text-gray-600">Automatic deduction ensures regular investment without market timing concerns.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SIPCalculator;
