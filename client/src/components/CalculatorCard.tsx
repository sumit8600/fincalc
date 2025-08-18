import { Link } from "wouter";

interface CalculatorCardProps {
  title: string;
  description: string;
  href: string;
  buttonText: string;
  icon: React.ReactNode;
  buttonColor: 'primary' | 'secondary';
  feature: string;
}

const CalculatorCard = ({ 
  title, 
  description, 
  href, 
  buttonText, 
  icon, 
  buttonColor,
  feature 
}: CalculatorCardProps) => {
  const buttonClasses = buttonColor === 'primary' 
    ? 'bg-primary hover:bg-emerald-600' 
    : 'bg-secondary hover:bg-indigo-600';

  return (
    <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-200 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">{title}</h2>
          <p className="text-gray-600">{description}</p>
        </div>
        <div className={`w-12 h-12 ${buttonColor === 'primary' ? 'bg-primary' : 'bg-secondary'} bg-opacity-10 rounded-xl flex items-center justify-center flex-shrink-0`}>
          {icon}
        </div>
      </div>
      <div className="flex items-center justify-between mt-6">
        <div className="text-sm text-gray-500">
          <span className="inline-flex items-center">
            <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path>
            </svg>
            {feature}
          </span>
        </div>
        <Link 
          href={href}
          className={`px-6 py-3 ${buttonClasses} text-white font-semibold rounded-xl shadow-md transition duration-300 hover:shadow-lg`}
        >
          {buttonText}
        </Link>
      </div>
    </div>
  );
};

export default CalculatorCard;
