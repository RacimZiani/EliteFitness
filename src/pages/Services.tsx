import { Check, ArrowRight } from 'lucide-react';

interface ServicesProps {
  onNavigate: (page: string) => void;
}

export default function Services({ onNavigate }: ServicesProps) {
  const services = [
    {
      name: 'Elite Personal Training',
      price: '$150',
      duration: 'per session',
      description: 'Premium one-on-one training tailored to your specific goals and fitness level.',
      features: [
        'Customized workout programs',
        'Form correction and technique coaching',
        'Progress tracking and assessments',
        'Nutrition guidance and meal planning',
        'Unlimited email support',
        'Flexible scheduling',
      ],
      popular: false,
    },
    {
      name: 'Transformation Package',
      price: '$1,200',
      duration: '10 sessions',
      description: 'Comprehensive program designed for serious results with dedicated support.',
      features: [
        'Everything in Elite Personal Training',
        'Weekly progress evaluations',
        'Personalized nutrition plan',
        'Body composition analysis',
        'Recovery and mobility protocols',
        'Priority scheduling',
        'Private training app access',
      ],
      popular: true,
    },
    {
      name: 'Elite Membership',
      price: '$2,400',
      duration: 'per month',
      description: 'Ultimate commitment to your fitness journey with unlimited access and premium support.',
      features: [
        'Unlimited training sessions',
        'Daily check-ins and accountability',
        'Advanced nutrition programming',
        'Supplement recommendations',
        'Lifestyle and habit coaching',
        '24/7 message support',
        'Monthly fitness assessments',
        'Guest training session included',
      ],
      popular: false,
    },
  ];

  return (
    <div className="bg-white pt-20">
      <section className="py-24 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-light mb-6 tracking-tight">
            Premium Training Services
          </h1>
          <p className="text-xl text-gray-600 font-light max-w-3xl mx-auto leading-relaxed">
            Choose the program that aligns with your goals. Every option includes personalized attention and expert guidance to ensure your success.
          </p>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <div
                key={service.name}
                className={`relative border-2 p-8 hover:shadow-2xl transition-all duration-300 ${
                  service.popular
                    ? 'border-black bg-gray-50 transform lg:-translate-y-4'
                    : 'border-gray-200'
                }`}
              >
                {service.popular && (
                  <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <span className="bg-black text-white px-6 py-1 text-xs font-light tracking-widest">
                      MOST POPULAR
                    </span>
                  </div>
                )}

                <div className="mb-8">
                  <h3 className="text-2xl font-light mb-2 tracking-wide">{service.name}</h3>
                  <div className="flex items-baseline gap-2 mb-4">
                    <span className="text-5xl font-light">{service.price}</span>
                    <span className="text-gray-600 font-light">{service.duration}</span>
                  </div>
                  <p className="text-gray-600 font-light leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <ul className="space-y-4 mb-8">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <Check size={20} className="flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700 font-light">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => onNavigate('contact')}
                  className={`w-full py-4 text-center font-light tracking-wide transition-all duration-300 ${
                    service.popular
                      ? 'bg-black text-white hover:bg-gray-900'
                      : 'bg-white text-black border-2 border-black hover:bg-black hover:text-white'
                  }`}
                >
                  Get Started
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative h-[400px] lg:h-[500px]">
              <img
                src="https://images.pexels.com/photos/4944523/pexels-photo-4944523.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Training session"
                className="absolute inset-0 w-full h-full object-cover shadow-2xl"
              />
            </div>

            <div>
              <h2 className="text-4xl md:text-5xl font-light mb-6 tracking-tight">
                What's Included
              </h2>
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-light mb-2 tracking-wide">Personalized Programming</h3>
                  <p className="text-gray-600 font-light leading-relaxed">
                    Every workout is designed specifically for your body, goals, and current fitness level. No generic programs—just results-driven training.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-light mb-2 tracking-wide">Expert Guidance</h3>
                  <p className="text-gray-600 font-light leading-relaxed">
                    Receive hands-on coaching, form corrections, and technique refinement to maximize results while minimizing injury risk.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-light mb-2 tracking-wide">Continuous Support</h3>
                  <p className="text-gray-600 font-light leading-relaxed">
                    Stay connected between sessions with ongoing support, accountability check-ins, and answers to all your fitness questions.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-light mb-6 tracking-tight">
            Not Sure Which Program is Right?
          </h2>
          <p className="text-xl text-gray-600 font-light mb-10 leading-relaxed">
            Schedule a complimentary consultation to discuss your goals and find the perfect training solution for you.
          </p>
          <button
            onClick={() => onNavigate('contact')}
            className="inline-flex items-center gap-3 bg-black text-white px-10 py-4 text-lg font-light tracking-wide hover:bg-gray-900 transition-all duration-300 transform hover:scale-105"
          >
            Book Free Consultation
            <ArrowRight size={20} />
          </button>
        </div>
      </section>
    </div>
  );
}
