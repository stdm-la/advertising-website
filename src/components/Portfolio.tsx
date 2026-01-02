const portfolioItems = [
  {
    title: "Tech Startup Rebrand",
    description: "Complete brand transformation for a fast-growing tech company",
    category: "Brand Strategy",
    image: "🚀",
  },
  {
    title: "E-commerce Campaign",
    description: "Multi-channel campaign that increased sales by 250%",
    category: "Digital Marketing",
    image: "🛍️",
  },
  {
    title: "Food & Beverage Launch",
    description: "Viral social media campaign for a new product launch",
    category: "Social Media",
    image: "🍔",
  },
  {
    title: "Non-Profit Awareness",
    description: "Award-winning campaign that raised awareness and donations",
    category: "Creative Campaigns",
    image: "❤️",
  },
  {
    title: "B2B SaaS Growth",
    description: "Strategic content marketing that doubled lead generation",
    category: "Content Creation",
    image: "💼",
  },
  {
    title: "Fashion Brand Revival",
    description: "Reimagined brand positioning for a heritage fashion label",
    category: "Brand Strategy",
    image: "👗",
  },
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Portfolio
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover the creative campaigns that have driven success for our clients
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {portfolioItems.map((item, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary/10 to-secondary/10 p-8 hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
            >
              <div className="text-6xl mb-4 transform group-hover:scale-110 transition-transform">
                {item.image}
              </div>
              <div className="mb-2">
                <span className="text-xs font-semibold text-primary uppercase tracking-wide">
                  {item.category}
                </span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                {item.title}
              </h3>
              <p className="text-gray-600">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

