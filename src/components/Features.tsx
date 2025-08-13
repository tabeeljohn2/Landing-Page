import React from 'react';
import { Volume2, Battery, Wifi, Shield, Mic, Settings } from 'lucide-react';

const features = [
  {
    icon: Volume2,
    title: 'Hi-Res Audio',
    description: 'Experience every detail with studio-quality sound reproduction up to 40kHz.',
    color: 'text-blue-600 dark:text-blue-400'
  },
  {
    icon: Shield,
    title: 'Active Noise Cancellation',
    description: 'Industry-leading ANC technology blocks up to 99% of ambient noise.',
    color: 'text-green-600 dark:text-green-400'
  },
  {
    icon: Battery,
    title: '40-Hour Battery',
    description: 'All-day listening with quick charge - 15 minutes for 3 hours of playback.',
    color: 'text-orange-600 dark:text-orange-400'
  },
  {
    icon: Wifi,
    title: 'Bluetooth 5.3',
    description: 'Stable connection with LDAC support for high-quality wireless audio.',
    color: 'text-purple-600 dark:text-purple-400'
  },
  {
    icon: Mic,
    title: 'Crystal Clear Calls',
    description: 'Dual-microphone array with AI-powered voice enhancement.',
    color: 'text-red-600 dark:text-red-400'
  },
  {
    icon: Settings,
    title: 'Smart Controls',
    description: 'Intuitive touch controls and customizable sound profiles via mobile app.',
    color: 'text-indigo-600 dark:text-indigo-400'
  }
];

export const Features: React.FC = () => {
  return (
    <section id="features" className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Premium Features
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Engineered with cutting-edge technology to deliver an uncompromising audio experience
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="group bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 dark:border-gray-700"
              >
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-800 mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className={`w-8 h-8 ${feature.color}`} />
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                  {feature.title}
                </h3>
                
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-20 bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-8 lg:p-12">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl lg:text-4xl font-bold text-white mb-4">
                Certified Audio Excellence
              </h3>
              <p className="text-blue-100 text-lg mb-6">
                Our headphones are Hi-Res Audio certified and tested by audio professionals worldwide. 
                Experience music the way artists intended.
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="bg-white/10 backdrop-blur-sm rounded-lg px-4 py-2">
                  <span className="text-white font-semibold">Hi-Res Audio</span>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-lg px-4 py-2">
                  <span className="text-white font-semibold">THX Certified</span>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-lg px-4 py-2">
                  <span className="text-white font-semibold">Sony LDAC</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/3394660/pexels-photo-3394660.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Professional Audio Setup"
                className="rounded-2xl shadow-2xl transform hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};