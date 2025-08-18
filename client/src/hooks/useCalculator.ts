import { useState } from "react";

export interface EMIResult {
  emi: number;
  totalInterest: number;
  totalPayable: number;
}

export interface SIPResult {
  maturityAmount: number;
  totalInvestment: number;
  totalGains: number;
}

export const useEMICalculator = () => {
  const [result, setResult] = useState<EMIResult | null>(null);

  const calculateEMI = (
    loanAmount: number, 
    interestRate: number, 
    tenure: number, 
    tenureUnit: 'years' | 'months'
  ): EMIResult => {
    const tenureInMonths = tenureUnit === 'years' ? tenure * 12 : tenure;
    const monthlyRate = interestRate / (12 * 100);
    
    const emi = (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, tenureInMonths)) / 
                (Math.pow(1 + monthlyRate, tenureInMonths) - 1);
    
    const totalPayable = emi * tenureInMonths;
    const totalInterest = totalPayable - loanAmount;

    const calculationResult = {
      emi: Math.round(emi),
      totalInterest: Math.round(totalInterest),
      totalPayable: Math.round(totalPayable)
    };

    setResult(calculationResult);
    return calculationResult;
  };

  return { result, calculateEMI };
};

export const useSIPCalculator = () => {
  const [result, setResult] = useState<SIPResult | null>(null);

  const calculateSIP = (
    sipAmount: number,
    expectedReturn: number,
    investmentPeriod: number
  ): SIPResult => {
    const monthlyReturn = expectedReturn / (12 * 100);
    const totalMonths = investmentPeriod * 12;
    
    const maturityAmount = sipAmount * (((Math.pow(1 + monthlyReturn, totalMonths) - 1) / monthlyReturn) * (1 + monthlyReturn));
    const totalInvestment = sipAmount * totalMonths;
    const totalGains = maturityAmount - totalInvestment;

    const calculationResult = {
      maturityAmount: Math.round(maturityAmount),
      totalInvestment: Math.round(totalInvestment),
      totalGains: Math.round(totalGains)
    };

    setResult(calculationResult);
    return calculationResult;
  };

  return { result, calculateSIP };
};

export const formatCurrency = (amount: number): string => {
  return `₹ ${amount.toLocaleString('en-IN')}`;
};
