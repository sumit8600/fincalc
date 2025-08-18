const Blog = () => {
  const blogPosts = [
    {
      id: 1,
      title: "How to Choose the Best Home Loan in 2024",
      description: "Complete guide to selecting the right home loan with best interest rates and flexible terms.",
      category: "LOAN TIPS",
      date: "Jan 15, 2024",
      readTime: "5 min read",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&h=400"
    },
    {
      id: 2,
      title: "SIP vs Lump Sum: Which is Better?",
      description: "Compare systematic investment plans with lump sum investments to maximize your returns.",
      category: "INVESTMENT",
      date: "Jan 12, 2024",
      readTime: "7 min read",
      image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&h=400"
    },
    {
      id: 3,
      title: "5 Ways to Improve Your Credit Score Fast",
      description: "Proven strategies to boost your credit score and get better loan approval rates.",
      category: "PERSONAL FINANCE",
      date: "Jan 10, 2024",
      readTime: "6 min read",
      image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&h=400"
    },
    {
      id: 4,
      title: "Understanding Loan Processing Fees",
      description: "Learn about various charges associated with loans and how to minimize them.",
      category: "LOAN TIPS",
      date: "Jan 8, 2024",
      readTime: "4 min read",
      image: "https://images.unsplash.com/photo-1554224154-26032fced110?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400"
    },
    {
      id: 5,
      title: "Mutual Fund Tax Benefits Under Section 80C",
      description: "Maximize your tax savings through ELSS mutual fund investments.",
      category: "INVESTMENT",
      date: "Jan 5, 2024",
      readTime: "8 min read",
      image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400"
    },
    {
      id: 6,
      title: "Emergency Fund: How Much Should You Save?",
      description: "Guidelines for building an adequate emergency fund for financial security.",
      category: "PERSONAL FINANCE",
      date: "Jan 3, 2024",
      readTime: "5 min read",
      image: "https://images.unsplash.com/photo-1579621970795-87facc2f976d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400"
    }
  ];

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'LOAN TIPS':
        return 'text-primary';
      case 'INVESTMENT':
        return 'text-secondary';
      case 'PERSONAL FINANCE':
        return 'text-emerald-600';
      default:
        return 'text-gray-600';
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="text-center mb-12">
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Financial Insights & Tips</h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Stay updated with the latest financial tips, loan guides, and investment strategies.
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {blogPosts.map((post) => (
          <article 
            key={post.id}
            className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1"
          >
            <img 
              src={post.image}
              alt={post.title}
              className="w-full h-48 object-cover"
            />
            <div className="p-6">
              <div className={`text-sm font-semibold mb-2 ${getCategoryColor(post.category)}`}>
                {post.category}
              </div>
              <h2 className="text-xl font-bold text-gray-900 mb-3">{post.title}</h2>
              <p className="text-gray-600 mb-4 line-clamp-2">{post.description}</p>
              <div className="text-sm text-gray-500">{post.date} • {post.readTime}</div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

export default Blog;
