import React from 'react';
import { Check, Star, Zap } from 'lucide-react';

const plans = [
  {
    name: 'AudioPro X1',
    price: 199,
    originalPrice: 249,
    popular: false,
    description: 'Perfect for casual listening and everyday use',
    features: [
      '30-hour battery life',
      'Bluetooth 5.0',
      'Basic noise reduction',
      'Comfortable ear cups',
      'Mobile app control',
      '1-year warranty'
    ],
    image: 'https://images.pexels.com/photos/3394649/pexels-photo-3394649.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    name: 'AudioPro X1 Pro',
    price: 299,
    originalPrice: 399,
    popular: true,
    description: 'Professional-grade headphones for audiophiles',
    features: [
      '40-hour battery life',
      'Bluetooth 5.3 + LDAC',
      'Active noise cancellation',
      'Hi-Res Audio certified',
      'Premium materials',
      'Advanced mobile app',
      '2-year warranty',
      'Free premium case'
    ],
    image: 'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=400'
  },
  {
    name: 'AudioPro X1 Max',
    price: 499,
    originalPrice: 599,
    popular: false,
    description: 'Ultimate audio experience for professionals',
    features: [
      '50-hour battery life',
      'Bluetooth 5.3 + Multi-codec',
      'Adaptive noise cancellation',
      'THX Certified audio',
      'Luxury materials',
      'Pro studio app',
      '3-year warranty',
      'Premium accessories kit',
      'Personalized tuning'
    ],
    image: 'https://images.pexels.com/photos/3394651/pexels-photo-3394651.jpeg?auto=compress&cs=tinysrgb&w=400'
  }
];

export const Pricing: React.FC = () => {
  return (
    <section id="pricing" className="py-20 bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
            Choose Your Perfect Audio Experience
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            From casual listening to professional audio work, we have the perfect headphones for your needs
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative rounded-3xl p-8 transition-all duration-300 transform hover:scale-105 ${
                plan.popular
                  ? 'bg-gradient-to-br from-white to-gray-50 shadow-2xl ring-4 ring-blue-500/50'
                  : 'bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-full text-sm font-bold flex items-center space-x-1">
                    <Star className="w-4 h-4 fill-current" />
                    <span>Most Popular</span>
                  </div>
                </div>
              )}

              <div className="text-center mb-8">
                <img
                  src={plan.image}
                  alt={plan.name}
                  className="w-48 h-48 object-cover rounded-2xl mx-auto mb-6 shadow-lg"
                />
                <h3 className={`text-2xl font-bold mb-2 ${plan.popular ? 'text-gray-900' : 'text-white'}`}>
                  {plan.name}
                </h3>
                <p className={`text-sm mb-4 ${plan.popular ? 'text-gray-600' : 'text-gray-300'}`}>
                  {plan.description}
                </p>
                <div className="flex items-center justify-center space-x-2 mb-4">
                  <span className={`text-4xl font-bold ${plan.popular ? 'text-gray-900' : 'text-white'}`}>
                    ${plan.price}
                  </span>
                  <div className="flex flex-col items-start">
                    <span className={`text-lg line-through ${plan.popular ? 'text-gray-500' : 'text-gray-400'}`}>
                      ${plan.originalPrice}
                    </span>
                    <span className="text-green-500 text-sm font-medium">
                      Save ${plan.originalPrice - plan.price}
                    </span>
                  </div>
                </div>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center space-x-3">
                    <Check className={`w-5 h-5 ${plan.popular ? 'text-green-600' : 'text-green-400'}`} />
                    <span className={`${plan.popular ? 'text-gray-700' : 'text-gray-200'}`}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <button
                className={`w-full py-4 px-6 rounded-xl font-semibold transition-all duration-300 transform hover:scale-[1.02] ${
                  plan.popular
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-lg hover:shadow-xl'
                    : 'bg-white/20 hover:bg-white/30 text-white border border-white/30'
                }`}
              >
                {plan.popular ? (
                  <div className="flex items-center justify-center space-x-2">
                    <Zap className="w-5 h-5" />
                    <span>Order Now</span>
                  </div>
                ) : (
                  'Order Now'
                )}
              </button>

              {plan.popular && (
                <div className="mt-4 text-center">
                  <div className="flex items-center justify-center space-x-1 text-sm text-gray-600">
                    <span>⭐</span>
                    <span>4.9/5 from 2,847 reviews</span>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
          <div className="text-center mb-6">
            <h3 className="text-2xl font-bold text-white mb-2">
              30-Day Money-Back Guarantee
            </h3>
            <p className="text-gray-300">
              Try any AudioPro headphones risk-free. Not satisfied? Get a full refund within 30 days.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6 text-center">
            <div className="flex flex-col items-center space-y-2">
              <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center">
                <Check className="w-6 h-6 text-green-400" />
              </div>
              <div className="text-white font-medium">Free Shipping</div>
              <div className="text-gray-400 text-sm">On all orders over $100</div>
            </div>
            
            <div className="flex flex-col items-center space-y-2">
              <div className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center">
                <Zap className="w-6 h-6 text-blue-400" />
              </div>
              <div className="text-white font-medium">Fast Delivery</div>
              <div className="text-gray-400 text-sm">2-3 business days</div>
            </div>
            
            <div className="flex flex-col items-center space-y-2">
              <div className="w-12 h-12 bg-purple-500/20 rounded-full flex items-center justify-center">
                <Star className="w-6 h-6 text-purple-400" />
              </div>
              <div className="text-white font-medium">Premium Support</div>
              <div className="text-gray-400 text-sm">24/7 customer service</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};