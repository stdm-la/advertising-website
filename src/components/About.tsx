export default function About() {
  return (
    <section id="about" className="py-20 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              About Us
            </h2>
            <p className="text-xl text-gray-300">
              Passionate about creating advertising that works
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold mb-4 text-secondary-light">
                Our Story
              </h3>
              <p className="text-gray-300 mb-4 leading-relaxed">
                Founded in 2015, CreativeAds has been at the forefront of digital advertising
                innovation. We combine creative excellence with data-driven strategies to deliver
                campaigns that not only look great but drive measurable results.
              </p>
              <p className="text-gray-300 leading-relaxed">
                Our team of strategists, creatives, and analysts work together to understand your
                business, identify opportunities, and craft campaigns that resonate with your audience
                and achieve your goals.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl text-center">
                <div className="text-4xl font-bold text-secondary-light mb-2">500+</div>
                <div className="text-gray-300">Campaigns Launched</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl text-center">
                <div className="text-4xl font-bold text-secondary-light mb-2">200+</div>
                <div className="text-gray-300">Happy Clients</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl text-center">
                <div className="text-4xl font-bold text-secondary-light mb-2">15+</div>
                <div className="text-gray-300">Industry Awards</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl text-center">
                <div className="text-4xl font-bold text-secondary-light mb-2">98%</div>
                <div className="text-gray-300">Client Satisfaction</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

