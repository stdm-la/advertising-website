const services = [
  {
    title: "Digital Marketing",
    description: "Comprehensive digital strategies that drive engagement and conversions across all platforms.",
    icon: "📱",
  },
  {
    title: "Brand Strategy",
    description: "Develop a strong brand identity that resonates with your target audience and stands out.",
    icon: "🎯",
  },
  {
    title: "Creative Campaigns",
    description: "Innovative campaigns that capture attention and create lasting impressions.",
    icon: "✨",
  },
  {
    title: "Social Media",
    description: "Engage your audience with compelling content that builds community and drives action.",
    icon: "📢",
  },
  {
    title: "Content Creation",
    description: "High-quality content that tells your story and connects with your customers.",
    icon: "🎬",
  },
  {
    title: "Analytics & Insights",
    description: "Data-driven insights to optimize your campaigns and maximize ROI.",
    icon: "📊",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Services
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We offer a full suite of advertising and marketing services to help your business thrive
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow transform hover:-translate-y-2 duration-300"
            >
              <div className="text-5xl mb-4">{service.icon}</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                {service.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

