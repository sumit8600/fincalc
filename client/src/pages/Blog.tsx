import { useState } from "react";

const FAQSection = () => {
  const [expandedFAQ, setExpandedFAQ] = useState<number | null>(null);

  const faqs = [
    {
      id: 1,
      question: "What is EMI and how is it calculated?",
      answer: "EMI (Equated Monthly Installment) is a fixed monthly payment for loans. It's calculated using the formula: EMI = [P × R × (1+R)^N] / [(1+R)^N-1], where P is principal, R is monthly interest rate, and N is tenure in months. EMI includes both principal and interest components."
    },
    {
      id: 2,
      question: "Which bank offers lowest home loan interest rates?",
      answer: "Currently, SBI and Bank of Baroda offer competitive rates starting from 8.40-8.50%. However, rates vary based on your credit score, income, and loan amount. Compare offers from multiple banks including HDFC, ICICI, and Axis Bank to find the best deal for your profile."
    },
    {
      id: 3,
      question: "How to improve loan eligibility?",
      answer: "Improve loan eligibility by: maintaining credit score above 750, showing stable income for 2+ years, reducing existing EMIs, adding a co-applicant, choosing longer tenure, and maintaining good banking relationship. Avoid multiple loan applications simultaneously."
    },
    {
      id: 4,
      question: "Documents required for personal loan application",
      answer: "Essential documents include: Identity proof (Aadhar/PAN), address proof, last 3 salary slips, bank statements (3-6 months), employment certificate, Form 16 or ITR, and passport-size photographs. Requirements may vary by lender."
    },
    {
      id: 5,
      question: "How to reduce EMI burden effectively?",
      answer: "Reduce EMI by: making partial prepayments, extending loan tenure, balance transfer to lower rate lender, loan restructuring during financial hardship, or converting to secured loan. Choose the method based on your financial situation."
    },
    {
      id: 6,
      question: "SIP vs Lump Sum - which is better?",
      answer: "SIP offers rupee cost averaging and is ideal for regular income earners with market timing uncertainty. Lump sum works better when markets are at low levels and you have large amount available. A hybrid approach often works best."
    },
    {
      id: 7,
      question: "How to calculate SIP returns?",
      answer: "SIP returns are calculated using compound annual growth rate (CAGR). Use formula: Final Value = Monthly SIP × [((1 + r)^n - 1) / r] × (1 + r), where r is monthly return rate and n is number of months. Online SIP calculators simplify this calculation."
    },
    {
      id: 8,
      question: "Best mutual funds for beginners?",
      answer: "Beginners should start with large-cap equity funds or balanced hybrid funds for stability. Consider index funds like Nifty 50 for low cost and broad market exposure. ELSS funds offer tax benefits under Section 80C. Start with SIPs for disciplined investing."
    },
    {
      id: 9,
      question: "Tax saving investment options in India",
      answer: "Section 80C offers ₹1.5 lakh deduction for: ELSS mutual funds, PPF, EPF, NSC, tax-saving FDs, ULIP, and home loan principal. Additionally, Section 80D covers health insurance premiums. Plan investments based on risk tolerance and liquidity needs."
    },
    {
      id: 10,
      question: "How much emergency fund should I maintain?",
      answer: "Maintain 6-12 months of expenses as emergency fund. Keep 3-6 months in liquid instruments like savings account or liquid funds, and remaining in short-term FDs or debt funds. This covers job loss, medical emergencies, or unexpected expenses."
    }
  ];

  const toggleFAQ = (id: number) => {
    setExpandedFAQ(expandedFAQ === id ? null : id);
  };

  return (
    <div className="space-y-4">
      {faqs.map((faq) => (
        <div 
          key={faq.id} 
          className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow duration-300"
        >
          <button
            onClick={() => toggleFAQ(faq.id)}
            className="w-full text-left p-4 bg-gray-50 hover:bg-gray-100 transition-colors duration-200 flex justify-between items-center"
          >
            <h3 className="font-semibold text-gray-900 pr-4">{faq.question}</h3>
            <svg 
              className={`w-5 h-5 text-gray-500 transition-transform duration-200 ${
                expandedFAQ === faq.id ? 'rotate-180' : ''
              }`}
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          {expandedFAQ === faq.id && (
            <div className="p-4 bg-white border-t border-gray-200 animate-fadeIn">
              <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

const Blog = () => {
  const blogPosts = [
    // General Loan Questions
    {
      id: 1,
      title: "What is a Loan and How Does it Work? Complete Guide 2024",
      description: "Understanding loans basics: definition, types, process, and how loans work in India. Essential guide for first-time borrowers.",
      category: "GENERAL LOANS",
      date: "Jan 20, 2024",
      readTime: "8 min read",
      content: `A loan is a financial agreement where a lender provides money to a borrower with the promise of repayment plus interest. In India, loans are regulated by RBI and offer various benefits for different needs.

**How Loans Work:**
1. **Application**: Submit documents and apply to lender
2. **Verification**: Lender checks credit score, income, and eligibility  
3. **Approval**: Loan amount and terms are finalized
4. **Disbursement**: Funds are transferred to your account
5. **Repayment**: Monthly EMIs until loan is fully paid

**Key Components:**
- **Principal**: Original loan amount
- **Interest Rate**: Cost of borrowing (8-20% in India)
- **Tenure**: Repayment period (1-30 years)
- **EMI**: Monthly payment amount
- **Processing Fee**: 0.5-2% of loan amount

**Documentation Required:**
- Identity proof (Aadhar, PAN, Passport)
- Address proof (Utility bills, Aadhar)
- Income proof (Salary slips, ITR, bank statements)
- Employment verification
- Bank statements (3-6 months)

Understanding these basics helps you make informed borrowing decisions and choose the right loan for your needs.`,
      image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400"
    },
    {
      id: 2,
      title: "Types of Loans Available in India - Complete List 2024",
      description: "Comprehensive guide to all loan types in India: personal, home, car, education, business loans with eligibility and interest rates.",
      category: "GENERAL LOANS",
      date: "Jan 18, 2024",
      readTime: "10 min read",
      content: `India offers various loan types to meet different financial needs. Here's a complete breakdown:

**Secured Loans:**
- **Home Loans**: 6.5-9.5% interest, up to 30 years tenure
- **Car Loans**: 7-12% interest, up to 7 years tenure  
- **Gold Loans**: 7-12% interest, quick approval
- **Loan Against Property**: 8.5-12% interest, high loan amounts

**Unsecured Loans:**
- **Personal Loans**: 10-24% interest, no collateral needed
- **Credit Card Loans**: 12-42% interest, instant approval
- **Education Loans**: 8.5-15% interest, moratorium period available

**Business Loans:**
- **MSME Loans**: 8-18% interest, government schemes available
- **Working Capital Loans**: Short-term financing
- **Equipment Financing**: For machinery purchases

**Government Schemes:**
- **Pradhan Mantri Awas Yojana**: Home loan subsidies
- **Mudra Loans**: Up to ₹10 lakh for small businesses
- **Education Loan Schemes**: Interest subsidies for students

Choose based on your specific needs, repayment capacity, and risk tolerance.`,
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400"
    },
    
    // Personal Loans
    {
      id: 3,
      title: "Personal Loan Guide 2024: How to Apply and Get Approved",
      description: "Complete guide to personal loans in India: application process, eligibility, documents, and tips for quick approval.",
      category: "PERSONAL LOANS",
      date: "Jan 15, 2024",
      readTime: "7 min read",
      content: `Personal loans are unsecured loans that can be used for any purpose without collateral. Here's everything you need to know:

**What is a Personal Loan?**
Personal loans provide quick funding for emergencies, debt consolidation, travel, medical expenses, or any personal need without requiring security.

**Eligibility Criteria:**
- Age: 21-65 years
- Minimum salary: ₹15,000-₹25,000 per month
- Work experience: 2+ years
- Credit score: 750+ preferred
- Stable employment history

**Application Process:**
1. Check eligibility online
2. Compare interest rates (10-24% typically)
3. Submit application with documents
4. Complete verification process
5. Loan disbursement within 24-48 hours

**Required Documents:**
- Identity proof (Aadhar, PAN)
- Address proof
- Latest 3 salary slips
- Bank statements (3-6 months)
- Employment certificate

**Tips for Quick Approval:**
- Maintain good credit score (750+)
- Choose shorter tenure for better rates
- Apply with existing bank relationship
- Ensure accurate documentation
- Avoid multiple applications simultaneously

Interest rates vary from 10-24% based on your profile. Compare offers from multiple lenders before deciding.`,
      image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400"
    },
    {
      id: 4,
      title: "Minimum Salary for Personal Loan: Requirements by Bank",
      description: "Bank-wise minimum salary requirements for personal loans in India, eligibility criteria, and how to qualify with lower income.",
      category: "PERSONAL LOANS",
      date: "Jan 12, 2024",
      readTime: "6 min read",
      content: `Minimum salary requirements vary by bank and significantly impact your personal loan eligibility. Here's a detailed breakdown:

**Major Banks Minimum Salary:**
- **SBI**: ₹15,000 per month (Metro), ₹12,000 (Non-metro)
- **HDFC Bank**: ₹25,000 per month
- **ICICI Bank**: ₹20,000 per month
- **Axis Bank**: ₹15,000 per month
- **Kotak Mahindra**: ₹25,000 per month
- **Yes Bank**: ₹18,000 per month

**NBFCs Minimum Salary:**
- **Bajaj Finserv**: ₹12,000 per month
- **Tata Capital**: ₹15,000 per month
- **Fullerton India**: ₹10,000 per month

**Factors Affecting Eligibility:**
- Location (Metro vs Non-metro)
- Employment type (Salaried vs Self-employed)
- Company category (MNC, PSU, Private)
- Work experience
- Credit history

**Tips for Lower Income Applicants:**
- Apply with co-applicant/guarantor
- Choose longer tenure for smaller EMIs
- Improve credit score before applying
- Consider secured loans as alternative
- Show additional income sources

**Self-employed Requirements:**
- Minimum annual turnover: ₹2-3 lakhs
- ITR for last 2-3 years
- Business vintage: 2+ years
- Current account statements

Remember, meeting minimum salary doesn't guarantee approval. Lenders consider multiple factors for final decision.`,
      image: "https://images.unsplash.com/photo-1554224154-26032fced110?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400"
    },
    
    // Home Loans  
    {
      id: 5,
      title: "Current Home Loan Interest Rates 2024: All Banks Comparison",
      description: "Latest home loan interest rates from all major banks in India. Compare rates, processing fees, and choose the best deal.",
      category: "HOME LOANS",
      date: "Jan 10, 2024",
      readTime: "9 min read",
      content: `Home loan interest rates in India range from 6.5% to 9.5% depending on the lender and borrower profile. Here's a comprehensive comparison:

**Current Interest Rates (Jan 2024):**

**Public Sector Banks:**
- **SBI Home Loan**: 8.50%-9.25%
- **Bank of Baroda**: 8.40%-9.15%
- **Punjab National Bank**: 8.45%-9.20%
- **Canara Bank**: 8.55%-9.30%

**Private Banks:**
- **HDFC Bank**: 8.60%-9.50%
- **ICICI Bank**: 8.70%-9.40%
- **Axis Bank**: 8.65%-9.35%
- **Kotak Mahindra**: 8.75%-9.45%

**NBFCs/HFCs:**
- **LIC Housing Finance**: 8.25%-9.00%
- **HDFC Ltd**: 8.65%-9.40%
- **Bajaj Housing Finance**: 8.70%-9.50%

**Factors Affecting Rates:**
- Credit score (higher score = lower rate)
- Loan amount and property value
- Employment profile
- Relationship with bank
- Loan-to-value ratio

**Types of Interest Rates:**
- **Fixed Rate**: Remains constant throughout tenure
- **Floating Rate**: Changes with market conditions
- **Hybrid Rate**: Fixed for initial years, then floating

**Tips to Get Lower Rates:**
- Maintain credit score above 750
- Make higher down payment (20%+)
- Choose shorter tenure if possible
- Negotiate based on existing relationship
- Compare multiple offers

Processing fees range from 0.25% to 1% of loan amount. Factor in total cost, not just interest rate.`,
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400"
    },
    {
      id: 6,
      title: "How Much Home Loan Can I Get on My Salary? Calculator Guide",
      description: "Calculate maximum home loan eligibility based on salary. Understand loan-to-income ratio and factors affecting loan amount.",
      category: "HOME LOANS", 
      date: "Jan 8, 2024",
      readTime: "8 min read",
      content: `Your home loan eligibility depends on multiple factors beyond just salary. Here's how to calculate maximum loan amount:

**Home Loan Eligibility Formula:**
Maximum EMI = 50-60% of monthly gross income
Loan Amount = EMI × Tenure Factor

**Salary-wise Loan Eligibility (Approximate):**
- **₹30,000 salary**: ₹15-20 lakh loan
- **₹50,000 salary**: ₹30-40 lakh loan  
- **₹75,000 salary**: ₹50-65 lakh loan
- **₹1,00,000 salary**: ₹75-90 lakh loan
- **₹1,50,000 salary**: ₹1.2-1.4 crore loan

**Factors Affecting Eligibility:**
- **Age**: Younger borrowers get higher amounts
- **Credit Score**: 750+ gets maximum eligibility
- **Existing EMIs**: Reduces available income
- **Property Value**: Maximum 80-90% financing
- **Employment Stability**: Affects approval

**Documents for Assessment:**
- Last 3 months salary slips
- Form 16 or ITR
- Bank statements (6 months)
- Employment certificate
- Property documents

**Ways to Increase Eligibility:**
- Add co-applicant (spouse/parent)
- Choose longer tenure (up to 30 years)
- Clear existing debts before applying
- Increase down payment contribution
- Show additional income sources

**Online Eligibility Calculator:**
Use our EMI calculator to determine:
- Maximum loan amount
- Monthly EMI for different amounts
- Optimal loan tenure
- Interest cost comparison

Remember, banks typically approve 80-90% of property value, so plan your down payment accordingly.`,
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400"
    },

    // Education Loans
    {
      id: 7,
      title: "Education Loan in India 2024: Complete Application Guide",
      description: "How to apply for education loan in India. Documents, eligibility, interest rates, and repayment options for students.",
      category: "EDUCATION LOANS",
      date: "Jan 5, 2024",
      readTime: "10 min read",
      content: `Education loans help students pursue higher studies in India and abroad. Here's a comprehensive guide:

**Types of Education Loans:**
- **Domestic Studies**: Up to ₹10 lakh, no collateral needed
- **Foreign Studies**: Up to ₹20 lakh without security
- **Higher Amount Loans**: Above limits require collateral

**Eligibility Criteria:**
- Indian citizen
- Secured admission in recognized institution
- Age: Usually no upper limit
- Co-applicant required (parent/spouse/in-laws)
- Good academic record

**Interest Rates:**
- **Public Banks**: 7%-12% per annum
- **Private Banks**: 9%-15% per annum
- **Government Schemes**: Subsidized rates for economically weaker sections

**Loan Coverage:**
- Tuition fees
- Hostel and mess charges
- Library and laboratory fees
- Study material and equipment
- Travel expenses (for foreign studies)
- Insurance premiums

**Repayment Terms:**
- **Moratorium Period**: Course duration + 1 year
- **Repayment Tenure**: 5-15 years after course completion
- **EMI starts**: After getting job or completing course

**Required Documents:**
- Admission letter from institution
- Fee structure details
- Academic records (10th, 12th, graduation)
- Income proof of co-applicant
- Identity and address proofs
- Passport (for foreign studies)

**Government Schemes:**
- **Central Sector Interest Subsidy**: For economically weaker students
- **Pradhan Mantri Vidya Lakshmi**: Online platform for education loans

Start application process early as documentation and approval can take time.`,
      image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400"
    },

    // Vehicle Loans
    {
      id: 8,
      title: "Car Loan EMI Calculator: ₹5 Lakh Loan Payment Details",
      description: "Calculate EMI for ₹5 lakh car loan. Compare different tenure options, interest rates, and choose the best car loan deal.",
      category: "VEHICLE LOANS",
      date: "Jan 3, 2024",
      readTime: "6 min read",
      content: `Planning to buy a car with ₹5 lakh loan? Here's detailed EMI calculation and comparison:

**₹5 Lakh Car Loan EMI at Different Rates:**

**3 Years (36 months):**
- 8% interest: ₹15,601 per month
- 9% interest: ₹15,899 per month
- 10% interest: ₹16,134 per month
- 12% interest: ₹16,607 per month

**5 Years (60 months):**
- 8% interest: ₹10,137 per month
- 9% interest: ₹10,377 per month
- 10% interest: ₹10,624 per month
- 12% interest: ₹11,122 per month

**7 Years (84 months):**
- 8% interest: ₹7,733 per month
- 9% interest: ₹7,999 per month
- 10% interest: ₹8,271 per month
- 12% interest: ₹8,828 per month

**Total Interest Cost:**
- 3 years @ 9%: ₹61,634
- 5 years @ 9%: ₹1,22,620
- 7 years @ 9%: ₹1,71,916

**Bank-wise Car Loan Rates:**
- **SBI**: 8.5%-10.5%
- **HDFC Bank**: 8.75%-12%
- **ICICI Bank**: 8.9%-12.5%
- **Axis Bank**: 9%-13%

**Factors Affecting EMI:**
- Vehicle type (new vs used)
- Vehicle age and model
- Down payment amount
- Loan tenure choice
- Your credit profile

**Money-Saving Tips:**
- Make higher down payment (20-25%)
- Choose optimal tenure (5-7 years)
- Compare rates from multiple lenders
- Negotiate processing fees
- Consider manufacturer financing deals

Use our calculator to find the EMI that fits your budget and choose accordingly.`,
      image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400"
    },

    // EMI and Repayment
    {
      id: 9,
      title: "What is EMI? Complete EMI Calculation Guide 2024",
      description: "Understanding EMI (Equated Monthly Installment): formula, calculation method, factors affecting EMI, and tips to reduce EMI burden.",
      category: "EMI & REPAYMENT",
      date: "Dec 28, 2023",
      readTime: "7 min read",
      content: `EMI (Equated Monthly Installment) is the fixed amount you pay monthly to repay a loan. Understanding EMI helps in better financial planning.

**EMI Formula:**
EMI = [P × R × (1+R)^N] / [(1+R)^N-1]

Where:
- P = Principal loan amount
- R = Monthly interest rate (Annual rate ÷ 12)
- N = Total number of months

**EMI Components:**
- **Principal**: Portion going towards loan repayment
- **Interest**: Cost of borrowing money
- **Insurance**: Loan protection (if applicable)

**EMI Calculation Example:**
Loan Amount: ₹10,00,000
Interest Rate: 9% per annum
Tenure: 20 years (240 months)

Monthly Rate (R) = 9% ÷ 12 = 0.75% = 0.0075
EMI = [10,00,000 × 0.0075 × (1.0075)^240] / [(1.0075)^240-1]
EMI = ₹8,997

**Factors Affecting EMI:**
- **Loan Amount**: Higher amount = Higher EMI
- **Interest Rate**: Higher rate = Higher EMI  
- **Tenure**: Longer tenure = Lower EMI (but higher total interest)
- **Loan Type**: Secured loans have lower rates

**EMI-to-Income Ratio:**
- Ideal ratio: 35-40% of monthly income
- Maximum acceptable: 50-60%
- Include all existing EMIs in calculation

**Ways to Reduce EMI:**
- Increase loan tenure
- Make partial prepayments
- Choose longer moratorium period
- Negotiate interest rates
- Balance transfer to lower rate lender

**EMI vs Interest Trend:**
Initially, interest component is higher. Over time, principal component increases while interest decreases.

Use EMI calculators for accurate calculations and compare different scenarios before choosing loan terms.`,
      image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400"
    },
    {
      id: 10,
      title: "How to Reduce Personal Loan EMI: 7 Proven Methods",
      description: "Effective strategies to reduce personal loan EMI burden. Lower your monthly payments through prepayment, tenure extension, and more.",
      category: "EMI & REPAYMENT",
      date: "Dec 25, 2023",
      readTime: "8 min read",
      content: `High personal loan EMIs can strain your budget. Here are proven methods to reduce your EMI burden:

**1. Loan Tenure Extension:**
- Increase repayment period
- Reduces monthly EMI significantly
- Increases total interest cost
- Best for temporary cash flow issues

**Example:** ₹5 lakh loan at 12%
- 3 years: EMI ₹16,607
- 5 years: EMI ₹11,122 (33% reduction)

**2. Partial Prepayment:**
- Pay extra amount towards principal
- Reduces outstanding balance
- Choose EMI reduction or tenure reduction
- Use bonuses/windfalls for prepayment

**3. Balance Transfer:**
- Switch to lender with lower interest rate
- Can save 1-3% on interest rate
- Factor in processing fees and charges
- Compare total cost before switching

**4. Top-up Loan Conversion:**
- Convert to secured loan (if eligible)
- Lower interest rates for secured loans
- Requires collateral or guarantor
- Significant EMI reduction possible

**5. EMI Moratorium:**
- Temporary EMI payment pause
- Available during financial emergencies
- Interest continues to accrue
- Increases total loan cost

**6. Loan Restructuring:**
- Negotiate new terms with existing lender
- Possible during financial hardship
- May involve fee or penalty
- Helps avoid default situation

**7. Income Increase Strategy:**
- Focus on increasing monthly income
- Take freelance work or side business
- Improve EMI-to-income ratio
- Long-term sustainable solution

**When to Use Each Method:**
- **Temporary issues**: Moratorium or restructuring
- **Extra funds available**: Prepayment
- **Permanent relief needed**: Tenure extension
- **Better rates available**: Balance transfer

Choose the method that best fits your financial situation and long-term goals.`,
      image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400"
    },

    // Investment
    {
      id: 11,
      title: "SIP vs Lump Sum: Which Investment Strategy is Better?",
      description: "Compare SIP and lump sum investment strategies. Understand benefits, risks, and choose the right approach for your goals.",
      category: "INVESTMENT",
      date: "Dec 20, 2023",
      readTime: "9 min read",
      content: `Choosing between SIP and lump sum investment depends on your financial situation and market conditions. Here's a detailed comparison:

**SIP (Systematic Investment Plan):**
**Benefits:**
- Rupee cost averaging reduces market volatility impact
- Disciplined investing builds long-term wealth
- No need to time the market
- Flexible investment amounts
- Power of compounding over time

**Example SIP Returns:**
₹5,000 monthly for 15 years at 12% returns:
- Total Investment: ₹9,00,000
- Maturity Value: ₹25,05,990
- Wealth Gain: ₹16,05,990

**Lump Sum Investment:**
**Benefits:**
- Immediate full market exposure
- Higher returns in bull markets
- No delay in investment growth
- Lower transaction costs
- Suitable for large available funds

**Example Lump Sum Returns:**
₹9,00,000 invested for 15 years at 12% returns:
- Maturity Value: ₹49,45,117
- Wealth Gain: ₹40,45,117

**When to Choose SIP:**
- Regular monthly income
- Market timing uncertainty
- Building investment discipline
- Small monthly surplus
- Volatile market conditions

**When to Choose Lump Sum:**
- Large amount available immediately
- Market at low levels
- Confident about market timing
- Stable income source
- Clear market uptrend

**Hybrid Approach:**
- Start with available lump sum
- Continue with monthly SIPs
- Invest windfalls as lump sum
- Balance between both strategies

**Market Timing Impact:**
- SIP reduces timing risk through averaging
- Lump sum requires good market timing
- Historical data shows both can be effective
- Consistency matters more than timing

**Tax Implications:**
- ELSS SIP: ₹1.5 lakh annual tax benefit
- Long-term capital gains: 10% above ₹1 lakh
- SIP provides better tax planning flexibility

The best approach depends on your risk tolerance, available funds, and investment goals. Consider a combination for optimal results.`,
      image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400"
    }
  ];

  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [selectedPost, setSelectedPost] = useState<any>(null);

  const categories = [
    'ALL',
    'GENERAL LOANS',
    'PERSONAL LOANS', 
    'HOME LOANS',
    'EDUCATION LOANS',
    'VEHICLE LOANS',
    'EMI & REPAYMENT',
    'INVESTMENT'
  ];

  const filteredPosts = selectedCategory === 'ALL' 
    ? blogPosts 
    : blogPosts.filter(post => post.category === selectedCategory);

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'GENERAL LOANS':
        return 'text-blue-600';
      case 'PERSONAL LOANS':
        return 'text-primary';
      case 'HOME LOANS':
        return 'text-orange-600';
      case 'EDUCATION LOANS':
        return 'text-purple-600';
      case 'VEHICLE LOANS':
        return 'text-red-600';
      case 'EMI & REPAYMENT':
        return 'text-indigo-600';
      case 'INVESTMENT':
        return 'text-secondary';
      default:
        return 'text-gray-600';
    }
  };

  const getCategoryBg = (category: string) => {
    switch (category) {
      case 'GENERAL LOANS':
        return 'bg-blue-100 hover:bg-blue-200';
      case 'PERSONAL LOANS':
        return 'bg-emerald-100 hover:bg-emerald-200';
      case 'HOME LOANS':
        return 'bg-orange-100 hover:bg-orange-200';
      case 'EDUCATION LOANS':
        return 'bg-purple-100 hover:bg-purple-200';
      case 'VEHICLE LOANS':
        return 'bg-red-100 hover:bg-red-200';
      case 'EMI & REPAYMENT':
        return 'bg-indigo-100 hover:bg-indigo-200';
      case 'INVESTMENT':
        return 'bg-violet-100 hover:bg-violet-200';
      default:
        return 'bg-gray-100 hover:bg-gray-200';
    }
  };

  if (selectedPost) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <button 
          onClick={() => setSelectedPost(null)}
          className="mb-6 text-primary hover:text-emerald-600 font-medium inline-flex items-center"
        >
          ← Back to all articles
        </button>
        
        <article className="bg-white rounded-2xl shadow-lg p-8 md:p-12 border border-gray-200 max-w-4xl mx-auto">
          <div className={`inline-block px-3 py-1 rounded-full text-sm font-semibold mb-4 ${getCategoryBg(selectedPost.category)} ${getCategoryColor(selectedPost.category)}`}>
            {selectedPost.category}
          </div>
          
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6 leading-tight">
            {selectedPost.title}
          </h1>
          
          <div className="text-gray-500 mb-8 flex items-center space-x-4 pb-6 border-b border-gray-200">
            <div className="flex items-center space-x-2">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
              </svg>
              <span>{selectedPost.date}</span>
            </div>
            <span>•</span>
            <div className="flex items-center space-x-2">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
              </svg>
              <span>{selectedPost.readTime}</span>
            </div>
          </div>
          
          <div className="mb-8">
            <p className="text-xl text-gray-600 leading-relaxed mb-6 font-light italic border-l-4 border-emerald-500 pl-6 bg-gray-50 py-4 rounded-r-lg">
              {selectedPost.description}
            </p>
            <img 
              src={selectedPost.image}
              alt={selectedPost.title}
              className="w-full h-64 object-cover rounded-xl shadow-md"
            />
          </div>
          
          <div className="prose prose-lg max-w-none">
            <div className="text-gray-800 leading-8 space-y-6 text-lg font-normal">
              {selectedPost.content?.split('\n\n').map((paragraph: string, index: number) => {
                // Handle headings (text starting with **)
                if (paragraph.startsWith('**') && paragraph.endsWith('**')) {
                  const heading = paragraph.replace(/\*\*/g, '');
                  return (
                    <h3 key={index} className="text-2xl font-bold text-gray-900 mt-10 mb-6 border-b-2 border-emerald-500 pb-3 first:mt-0">
                      {heading}
                    </h3>
                  );
                }
                
                // Handle bullet points
                if (paragraph.includes('- **') || paragraph.includes('- ')) {
                  const items = paragraph.split('\n- ').filter(item => item.trim());
                  return (
                    <ul key={index} className="space-y-4 ml-0 my-6">
                      {items.map((item, itemIndex) => {
                        const cleanItem = item.replace(/^- /, '').replace(/\*\*(.*?)\*\*/g, '<strong class="text-gray-900 font-semibold">$1</strong>');
                        return (
                          <li key={itemIndex} className="flex items-start p-3 bg-gray-50 rounded-lg border-l-4 border-emerald-500">
                            <span className="text-emerald-500 font-bold mr-4 mt-1 text-lg">•</span>
                            <span className="flex-1" dangerouslySetInnerHTML={{ __html: cleanItem }} />
                          </li>
                        );
                      })}
                    </ul>
                  );
                }
                
                // Handle numbered lists
                if (/^\d+\./.test(paragraph)) {
                  const items = paragraph.split(/\n\d+\./).filter(item => item.trim());
                  return (
                    <ol key={index} className="space-y-4 ml-0 my-6">
                      {items.map((item, itemIndex) => {
                        const cleanItem = item.replace(/^\d+\.\s*/, '').replace(/\*\*(.*?)\*\*/g, '<strong class="text-gray-900 font-semibold">$1</strong>');
                        return (
                          <li key={itemIndex} className="flex items-start p-3 bg-gradient-to-r from-emerald-50 to-green-50 rounded-lg border-l-4 border-emerald-500">
                            <span className="text-emerald-600 font-bold mr-4 min-w-8 h-8 bg-emerald-500 text-white rounded-full flex items-center justify-center text-sm">{itemIndex + 1}</span>
                            <span className="flex-1 pt-1" dangerouslySetInnerHTML={{ __html: cleanItem }} />
                          </li>
                        );
                      })}
                    </ol>
                  );
                }
                
                // Handle regular paragraphs
                if (paragraph.trim()) {
                  const formattedParagraph = paragraph
                    .replace(/\*\*(.*?)\*\*/g, '<strong class="text-gray-900 font-semibold">$1</strong>')
                    .replace(/₹/g, '<span class="text-emerald-600 font-semibold">₹</span>')
                    .replace(/(\d+[\.\-]\d+%)/g, '<span class="font-semibold text-indigo-600">$1</span>');
                  
                  return (
                    <p key={index} className="text-gray-700 leading-relaxed mb-6 text-justify" dangerouslySetInnerHTML={{ __html: formattedParagraph }} />
                  );
                }
                
                return null;
              })}
            </div>
          </div>
          
          <div className="mt-8 p-6 bg-gray-50 rounded-xl border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Need Financial Calculations?</h3>
            <p className="text-gray-600 mb-4">Use our free calculators to plan your finances better</p>
            <div className="flex flex-wrap gap-3">
              <a href="/emi-calculator" className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-emerald-600 transition duration-300">
                EMI Calculator
              </a>
              <a href="/sip-calculator" className="px-4 py-2 bg-secondary text-white rounded-lg hover:bg-indigo-600 transition duration-300">
                SIP Calculator
              </a>
            </div>
          </div>
        </article>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* SEO Optimized Header */}
      <div className="text-center mb-12">
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
          Financial Insights & Loan Guides for India
        </h1>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          Comprehensive guides on loans, EMI calculations, investment strategies, and financial planning. 
          Expert advice for personal loans, home loans, education loans, and more.
        </p>
      </div>

      {/* Category Filter */}
      <div className="mb-8">
        <div className="flex flex-wrap gap-3 justify-center">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition duration-300 ${
                selectedCategory === category
                  ? 'bg-primary text-white shadow-md'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category === 'ALL' ? 'All Categories' : category}
            </button>
          ))}
        </div>
      </div>

      {/* Articles Count */}
      <div className="mb-6">
        <p className="text-gray-600 text-center">
          Showing {filteredPosts.length} article{filteredPosts.length !== 1 ? 's' : ''} 
          {selectedCategory !== 'ALL' && ` in ${selectedCategory}`}
        </p>
      </div>
      
      {/* Blog Posts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredPosts.map((post) => (
          <article 
            key={post.id}
            className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 cursor-pointer"
            onClick={() => setSelectedPost(post)}
          >
            <img 
              src={post.image}
              alt={post.title}
              className="w-full h-48 object-cover"
            />
            <div className="p-6">
              <div className={`inline-block px-3 py-1 rounded-full text-sm font-semibold mb-3 ${getCategoryBg(post.category)} ${getCategoryColor(post.category)}`}>
                {post.category}
              </div>
              <h2 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">
                {post.title}
              </h2>
              <p className="text-gray-600 mb-4 line-clamp-3">
                {post.description}
              </p>
              <div className="flex justify-between items-center text-sm text-gray-500">
                <span>{post.date}</span>
                <span>{post.readTime}</span>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Interactive FAQ Section */}
      <div className="mt-16 bg-white rounded-2xl shadow-lg p-8 border border-gray-200">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
          Frequently Asked Financial Questions
        </h2>
        <p className="text-gray-600 text-center mb-8">
          Get quick answers to common loan and investment questions
        </p>
        <FAQSection />
      </div>
    </div>
  );
};

export default Blog;
