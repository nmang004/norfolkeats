import { MapPin, Heart, DollarSign, Users } from 'lucide-react';
import { motion } from 'framer-motion';
import Button from '../components/ui/Button';
import ScrollReveal from '../components/common/ScrollReveal';
import CountUp from '../components/common/CountUp';
import { impactStats, districtsServed } from '../data/stats';

function Impact() {
  const stats = [
    {
      icon: Users,
      ...impactStats.restaurantsSupported
    },
    {
      icon: DollarSign,
      ...impactStats.feesCharged
    },
    {
      icon: Heart,
      ...impactStats.localPercentage
    },
    {
      icon: MapPin,
      ...impactStats.valueDelivered
    }
  ];

  const districts = [
    { name: "Downtown", x: 55, y: 45 },
    { name: "Ghent", x: 40, y: 50 },
    { name: "Ocean View", x: 35, y: 25 },
    { name: "Park Place", x: 60, y: 60 },
    { name: "Wards Corner", x: 70, y: 35 },
    { name: "Military Circle", x: 75, y: 55 }
  ];

  return (
    <div className="min-h-screen bg-navy-900">
      {/* Hero Section */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-gold-500 font-medium mb-4 tracking-wide"
          >
            COMMUNITY IMPACT REPORT
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4"
          >
            Community Impact
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-gray-400 text-lg max-w-2xl mx-auto"
          >
            Transparency in action. See how we're making a difference in Norfolk's restaurant community.
          </motion.p>
        </div>
      </section>

      {/* Stats Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <ScrollReveal key={index} delay={index * 0.1}>
                <div className="bg-navy-800/50 backdrop-blur-sm rounded-2xl p-6 border border-navy-700 text-center h-full">
                  <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-gold-500/10 flex items-center justify-center">
                    <stat.icon className="w-6 h-6 text-gold-500" />
                  </div>
                  <p className="text-gold-500 font-serif text-4xl md:text-5xl font-bold mb-2">
                    <CountUp end={stat.display} />
                  </p>
                  <p className="text-white font-semibold mb-1">
                    {stat.label}
                  </p>
                  <p className="text-gray-500 text-sm">
                    {stat.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-12">
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-white mb-4">
                Our Reach Across Norfolk
              </h2>
              <p className="text-gray-400 max-w-2xl mx-auto">
                Each connection represents a restaurant we've helped bring online. Together, we're building a stronger digital presence for Norfolk's culinary community.
              </p>
            </div>
          </ScrollReveal>

          {/* Interactive Map Visualization */}
          <ScrollReveal delay={0.2}>
            <div className="relative max-w-4xl mx-auto">
              <div className="aspect-video bg-navy-800/50 rounded-2xl border border-navy-700 overflow-hidden relative">
                {/* Map Background */}
                <div className="absolute inset-0 opacity-20">
                  <svg viewBox="0 0 100 100" className="w-full h-full">
                    {/* Simplified Norfolk area outline */}
                    <path
                      d="M20,30 Q30,20 50,25 T80,30 Q90,40 85,60 T70,80 Q50,85 30,75 T20,50 Z"
                      fill="none"
                      stroke="#f59e0b"
                      strokeWidth="0.5"
                    />
                  </svg>
                </div>

                {/* District Points */}
                {districts.map((district, index) => (
                  <motion.div
                    key={index}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.3, delay: 0.5 + index * 0.1 }}
                    className="absolute transform -translate-x-1/2 -translate-y-1/2 group"
                    style={{ left: `${district.x}%`, top: `${district.y}%` }}
                  >
                    {/* Pulse Effect */}
                    <div className="absolute inset-0 w-4 h-4 bg-gold-500 rounded-full animate-ping opacity-20"></div>
                    {/* Point */}
                    <div className="relative w-4 h-4 bg-gold-500 rounded-full border-2 border-navy-900 cursor-pointer hover:scale-150 transition-transform">
                      {/* Connection lines */}
                      <svg className="absolute -inset-8 w-20 h-20 opacity-30">
                        <line x1="50%" y1="50%" x2="30%" y2="20%" stroke="#f59e0b" strokeWidth="1" />
                        <line x1="50%" y1="50%" x2="70%" y2="30%" stroke="#f59e0b" strokeWidth="1" />
                        <line x1="50%" y1="50%" x2="60%" y2="80%" stroke="#f59e0b" strokeWidth="1" />
                      </svg>
                    </div>
                    {/* Label */}
                    <div className="absolute left-1/2 -translate-x-1/2 top-6 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                      <span className="bg-navy-900 text-gold-500 text-xs px-2 py-1 rounded">
                        {district.name}
                      </span>
                    </div>
                  </motion.div>
                ))}

                {/* Norfolk Label */}
                <div className="absolute bottom-8 right-8 text-right">
                  <p className="text-white font-serif text-2xl font-bold">Norfolk</p>
                  <p className="text-gold-500 text-sm">Virginia</p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Digital Equity Gap Section */}
      <section className="py-16 md:py-24 bg-navy-800/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-white mb-6">
              The Digital Equity Gap
            </h2>
            <blockquote className="text-xl text-gray-300 leading-relaxed mb-8">
              "In Norfolk, 60% of independent restaurants lack a professional web presence. Meanwhile, large chains dominate online searches, making it harder for local gems to be discovered. NRI bridges this gap by providing enterprise-grade digital tools to the restaurants that need them most—completely free of charge."
            </blockquote>
          </ScrollReveal>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="bg-navy-800/50 rounded-2xl p-8 md:p-12 border border-navy-700 text-center">
              <svg className="w-12 h-12 mx-auto mb-6 text-gold-500" fill="currentColor" viewBox="0 0 24 24">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
              </svg>
              <blockquote className="text-xl md:text-2xl text-white font-serif italic mb-6 leading-relaxed">
                "Before NRI, we relied on word of mouth. Now customers find us online every day. It's changed everything for our family business."
              </blockquote>
              <div>
                <p className="text-gold-500 font-semibold">Maria Santos</p>
                <p className="text-gray-400 text-sm">Owner, La Cocina Mexicana</p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-white mb-4">
              Help Us Reach More Restaurants
            </h2>
            <p className="text-gray-400 text-lg mb-8">
              Every dollar helps a local restaurant thrive.
            </p>
            <Button to="/donate" size="lg">
              Donate Today
            </Button>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}

export default Impact;
