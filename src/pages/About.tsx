import { Award, BookOpen, Heart, Target } from 'lucide-react';

export default function About() {
  return (
    <div className="bg-white pt-20">
      <section className="py-24 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative h-[500px] lg:h-[600px]">
              <img
                src="https://images.pexels.com/photos/4944521/pexels-photo-4944521.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Fitness coach"
                className="absolute inset-0 w-full h-full object-cover shadow-2xl"
              />
            </div>

            <div>
              <h1 className="text-5xl md:text-6xl font-light mb-6 tracking-tight">
                Meet Your Coach
              </h1>
              <p className="text-xl text-gray-600 font-light mb-6 leading-relaxed">
                I'm dedicated to helping ambitious individuals achieve their fitness goals through science-backed training methods and unwavering support.
              </p>
              <p className="text-lg text-gray-600 font-light mb-6 leading-relaxed">
                With over a decade of experience in personal training, sports conditioning, and nutrition coaching, I've helped hundreds of clients transform their bodies and minds. My approach combines cutting-edge exercise science with personalized attention to create sustainable, long-lasting results.
              </p>
              <p className="text-lg text-gray-600 font-light leading-relaxed">
                Every client receives a tailored program designed specifically for their body type, lifestyle, and goals. Whether you're training for a specific event, recovering from injury, or simply want to look and feel your best, I'm here to guide you every step of the way.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-light mb-16 text-center tracking-tight">
            Credentials & Certifications
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div className="border border-gray-200 p-8 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-black text-white flex items-center justify-center mb-6">
                <Award size={24} />
              </div>
              <h3 className="text-xl font-light mb-3 tracking-wide">NASM Certified Personal Trainer</h3>
              <p className="text-gray-600 font-light leading-relaxed">
                Nationally recognized certification demonstrating expertise in program design, exercise technique, and client assessment.
              </p>
            </div>

            <div className="border border-gray-200 p-8 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-black text-white flex items-center justify-center mb-6">
                <BookOpen size={24} />
              </div>
              <h3 className="text-xl font-light mb-3 tracking-wide">Sports Nutrition Specialist</h3>
              <p className="text-gray-600 font-light leading-relaxed">
                Advanced certification in nutrition planning and dietary strategies for optimal performance and body composition.
              </p>
            </div>

            <div className="border border-gray-200 p-8 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-black text-white flex items-center justify-center mb-6">
                <Target size={24} />
              </div>
              <h3 className="text-xl font-light mb-3 tracking-wide">Corrective Exercise Specialist</h3>
              <p className="text-gray-600 font-light leading-relaxed">
                Specialized training in injury prevention, rehabilitation, and movement optimization for pain-free performance.
              </p>
            </div>

            <div className="border border-gray-200 p-8 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-black text-white flex items-center justify-center mb-6">
                <Heart size={24} />
              </div>
              <h3 className="text-xl font-light mb-3 tracking-wide">CPR & First Aid Certified</h3>
              <p className="text-gray-600 font-light leading-relaxed">
                Current certification ensuring client safety during all training sessions and emergency preparedness.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl md:text-5xl font-light mb-12 text-center tracking-tight">
            Training Philosophy
          </h2>

          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-light mb-4 tracking-wide">Individualization First</h3>
              <p className="text-lg text-gray-600 font-light leading-relaxed">
                There is no one-size-fits-all approach to fitness. I believe in creating completely customized programs that align with your unique body, goals, and lifestyle. Every exercise, every rep, and every rest period is chosen with your specific needs in mind.
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-light mb-4 tracking-wide">Progressive Excellence</h3>
              <p className="text-lg text-gray-600 font-light leading-relaxed">
                Sustainable results come from consistent, progressive improvement. I focus on building a strong foundation and systematically advancing your capabilities. Small, measured progress compounds into remarkable transformations over time.
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-light mb-4 tracking-wide">Holistic Wellness</h3>
              <p className="text-lg text-gray-600 font-light leading-relaxed">
                True fitness extends beyond the gym. My approach integrates training, nutrition, recovery, and mindset. I work with you to develop habits that support not just physical transformation, but overall life enhancement and long-term well-being.
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-light mb-4 tracking-wide">Accountability & Support</h3>
              <p className="text-lg text-gray-600 font-light leading-relaxed">
                Success requires both challenge and encouragement. I provide the structure, accountability, and motivation you need while celebrating every milestone along your journey. You're never alone in this process.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-black text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <blockquote className="text-3xl md:text-4xl font-light italic mb-8 leading-relaxed">
            "Your body can stand almost anything. It's your mind that you have to convince."
          </blockquote>
          <p className="text-xl text-gray-400 font-light">
            Let's work together to unlock your full potential.
          </p>
        </div>
      </section>
    </div>
  );
}
