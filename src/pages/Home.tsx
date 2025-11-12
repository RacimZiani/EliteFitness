import { ArrowRight, Award, Users, TrendingUp } from 'lucide-react';

interface HomeProps {
  onNavigate: (page: string) => void;
}

export default function Home({ onNavigate }: HomeProps) {
  return (
    <div className="bg-white">
      <section className="relative h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-white">
        <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/4162449/pexels-photo-4162449.jpeg?auto=compress&cs=tinysrgb&w=1920')] bg-cover bg-center opacity-10"></div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-7xl font-light tracking-tight text-black mb-6">
            Transform Your Body.<br />
            <span className="font-normal">Elevate Your Life.</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 font-light mb-12 max-w-2xl mx-auto leading-relaxed">
            Premium one-on-one training tailored to your goals. Experience the difference of personalized fitness coaching.
          </p>
          <button
            onClick={() => onNavigate('contact')}
            className="group inline-flex items-center gap-3 bg-black text-white px-10 py-4 text-lg font-light tracking-wide hover:bg-gray-900 transition-all duration-300 transform hover:scale-105"
          >
            Book a Session
            <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
          </button>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-black text-white mb-6">
                <Award size={28} />
              </div>
              <h3 className="text-2xl font-light mb-4 tracking-wide">Certified Excellence</h3>
              <p className="text-gray-600 font-light leading-relaxed">
                Over 10 years of experience with internationally recognized certifications in fitness training and nutrition.
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-black text-white mb-6">
                <Users size={28} />
              </div>
              <h3 className="text-2xl font-light mb-4 tracking-wide">Personalized Approach</h3>
              <p className="text-gray-600 font-light leading-relaxed">
                Every program is custom-designed to match your unique goals, lifestyle, and physical capabilities.
              </p>
            </div>

            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-black text-white mb-6">
                <TrendingUp size={28} />
              </div>
              <h3 className="text-2xl font-light mb-4 tracking-wide">Proven Results</h3>
              <p className="text-gray-600 font-light leading-relaxed">
                Join hundreds of clients who have achieved lasting transformations through dedicated training and support.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-light mb-6 tracking-tight">
                Your Journey Starts Here
              </h2>
              <p className="text-lg text-gray-600 font-light mb-6 leading-relaxed">
                Elite Fitness is more than just training—it's a commitment to excellence. Whether you're looking to build strength, lose weight, or enhance athletic performance, I provide the expertise and motivation to help you succeed.
              </p>
              <p className="text-lg text-gray-600 font-light mb-8 leading-relaxed">
                With a focus on sustainable results and holistic wellness, every session is designed to push your limits while respecting your body's needs.
              </p>
              <button
                onClick={() => onNavigate('about')}
                className="inline-flex items-center gap-2 text-black font-light tracking-wide border-b-2 border-black pb-1 hover:border-gray-600 hover:text-gray-600 transition-all"
              >
                Learn More About My Approach
                <ArrowRight size={18} />
              </button>
            </div>
            <div className="relative h-96 lg:h-full min-h-[400px]">
              <img
                src="https://images.pexels.com/photos/4944513/pexels-photo-4944513.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Personal training session"
                className="absolute inset-0 w-full h-full object-cover shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-black text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-light mb-6 tracking-tight">
            Ready to Begin?
          </h2>
          <p className="text-xl text-gray-300 font-light mb-10 leading-relaxed">
            Take the first step towards your transformation. Book a complimentary consultation to discuss your goals.
          </p>
          <button
            onClick={() => onNavigate('contact')}
            className="inline-flex items-center gap-3 bg-white text-black px-10 py-4 text-lg font-light tracking-wide hover:bg-gray-100 transition-all duration-300 transform hover:scale-105"
          >
            Get Started Today
            <ArrowRight size={20} />
          </button>
        </div>
      </section>
    </div>
  );
}
