import { Heart, DollarSign, Users, Building2, Gift, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import Button from '../components/ui/Button';
import ScrollReveal from '../components/common/ScrollReveal';
import { donationBreakdown } from '../data/stats';

function Donate() {
  const donationTiers = [
    {
      amount: 25,
      name: "Supporter",
      description: "Covers one month of hosting for a restaurant website",
      icon: Heart
    },
    {
      amount: 50,
      name: "Champion",
      description: "Funds custom photography for a restaurant",
      icon: Users
    },
    {
      amount: 100,
      name: "Patron",
      description: "Sponsors a complete website build",
      icon: Gift,
      featured: true
    },
    {
      amount: 250,
      name: "Benefactor",
      description: "Supports an entire restaurant's digital transformation",
      icon: Building2
    }
  ];

  const impactPoints = [
    "100% of donations go directly to restaurant support",
    "Your gift is tax-deductible (501(c)(3) status)",
    "Receive monthly updates on community impact",
    "Be recognized as an NRI supporter"
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-navy-900 to-navy-800 py-20 md:py-32">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gold-500/10 flex items-center justify-center">
              <Heart className="w-10 h-10 text-gold-500" />
            </div>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Fuel Norfolk's Restaurant Revolution
            </h1>
            <p className="text-gray-300 text-xl max-w-2xl mx-auto">
              Your donation helps independent restaurants thrive in the digital age. Every dollar makes a difference.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Donation Tiers */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-12">
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy-900 mb-4">
                Choose Your Impact Level
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Select a donation amount that works for you. Every contribution helps Norfolk's restaurants succeed.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {donationTiers.map((tier, index) => (
              <ScrollReveal key={index} delay={index * 0.1}>
                <div
                  className={`relative rounded-2xl p-6 h-full flex flex-col ${
                    tier.featured
                      ? 'bg-gold-500 text-navy-900 shadow-xl scale-105'
                      : 'bg-gray-50 hover:bg-gray-100'
                  } transition-all duration-300`}
                >
                  {tier.featured && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-navy-900 text-white text-xs font-semibold px-3 py-1 rounded-full">
                      Most Popular
                    </span>
                  )}
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 ${
                    tier.featured ? 'bg-navy-900/10' : 'bg-gold-500/10'
                  }`}>
                    <tier.icon className={`w-6 h-6 ${tier.featured ? 'text-navy-900' : 'text-gold-500'}`} />
                  </div>
                  <p className={`text-4xl font-bold mb-1 ${tier.featured ? 'text-navy-900' : 'text-navy-900'}`}>
                    ${tier.amount}
                  </p>
                  <p className={`font-semibold mb-2 ${tier.featured ? 'text-navy-900' : 'text-gold-600'}`}>
                    {tier.name}
                  </p>
                  <p className={`text-sm flex-grow ${tier.featured ? 'text-navy-900/80' : 'text-gray-600'}`}>
                    {tier.description}
                  </p>
                  <Button
                    href={`#donate-${tier.amount}`}
                    variant={tier.featured ? 'secondary' : 'primary'}
                    className="w-full mt-4"
                  >
                    Donate ${tier.amount}
                  </Button>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* Custom Amount */}
          <ScrollReveal>
            <div className="max-w-md mx-auto bg-navy-900 rounded-2xl p-8 text-center">
              <DollarSign className="w-10 h-10 text-gold-500 mx-auto mb-4" />
              <h3 className="font-serif text-xl font-bold text-white mb-2">
                Custom Amount
              </h3>
              <p className="text-gray-400 mb-4">
                Every dollar makes a difference in Norfolk's restaurant community.
              </p>
              <Button href="#donate-custom" size="lg" className="w-full">
                Give Any Amount
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Where Your Money Goes */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <ScrollReveal>
              <div>
                <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy-900 mb-4">
                  Where Your Donations Go
                </h2>
                <p className="text-gray-600 mb-8">
                  We believe in complete transparency. Here's exactly how your support helps Norfolk's restaurant community.
                </p>

                <div className="space-y-4">
                  {donationBreakdown.map((item, index) => (
                    <div key={index}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-700">{item.label}</span>
                        <span className="font-semibold text-navy-900">{item.percentage}%</span>
                      </div>
                      <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${item.percentage}%` }}
                          transition={{ duration: 1, delay: index * 0.1 }}
                          className={`h-full ${item.color} rounded-full`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <h3 className="font-serif text-xl font-bold text-navy-900 mb-6">
                  Your Gift Includes
                </h3>
                <ul className="space-y-4">
                  {impactPoints.map((point, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-gold-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-600">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Ways to Give */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-12">
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy-900 mb-4">
                Other Ways to Give
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <ScrollReveal delay={0}>
              <div className="text-center p-6">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gold-500/10 flex items-center justify-center">
                  <Heart className="w-8 h-8 text-gold-500" />
                </div>
                <h3 className="font-semibold text-navy-900 mb-2">Monthly Giving</h3>
                <p className="text-gray-600 text-sm">
                  Become a sustaining supporter with a recurring monthly donation.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <div className="text-center p-6">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gold-500/10 flex items-center justify-center">
                  <Building2 className="w-8 h-8 text-gold-500" />
                </div>
                <h3 className="font-semibold text-navy-900 mb-2">Corporate Sponsorship</h3>
                <p className="text-gray-600 text-sm">
                  Partner with NRI to support our mission and gain visibility in the community.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <div className="text-center p-6">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gold-500/10 flex items-center justify-center">
                  <Users className="w-8 h-8 text-gold-500" />
                </div>
                <h3 className="font-semibold text-navy-900 mb-2">Volunteer</h3>
                <p className="text-gray-600 text-sm">
                  Donate your time and skills to help build websites for local restaurants.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Tax Info */}
      <section className="py-12 bg-navy-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-400">
            Norfolk Restaurant Initiative is a registered 501(c)(3) nonprofit organization.
            <br />
            Your donation is tax-deductible to the extent allowed by law.
          </p>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 md:py-24 bg-gold-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy-900 mb-4">
              Ready to Make a Difference?
            </h2>
            <p className="text-navy-900/80 text-lg mb-8">
              Join hundreds of supporters who believe in Norfolk's local restaurant community.
            </p>
            <Button variant="secondary" size="lg" href="#donate-now">
              Donate Now
            </Button>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}

export default Donate;
