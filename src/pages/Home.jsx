import { Link } from 'react-router-dom';
import { ArrowRight, Users, Globe, Leaf, Quote } from 'lucide-react';
import { motion } from 'framer-motion';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import ScrollReveal from '../components/common/ScrollReveal';
import CountUp from '../components/common/CountUp';
import { getFeaturedTestimonials } from '../data/testimonials';
import { homeStats } from '../data/stats';

function Home() {
  const initiatives = [
    {
      title: "Community Kitchen Project",
      description: "Providing shared kitchen spaces and culinary resources to help aspiring restaurant owners launch their dreams.",
      icon: Users,
      image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=400&h=250&fit=crop"
    },
    {
      title: "Digital Presence Program",
      description: "Building free, professional websites for local restaurants to compete in the digital age.",
      icon: Globe,
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=250&fit=crop"
    },
    {
      title: "Local Sourcing Grants",
      description: "Connecting restaurants with local farms and suppliers through micro-grants that keep dollars in our community.",
      icon: Leaf,
      image: "https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=400&h=250&fit=crop"
    }
  ];

  const testimonials = getFeaturedTestimonials(3);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-[600px] flex items-center">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600&h=900&fit=crop')"
          }}
        >
          <div className="absolute inset-0 bg-navy-900/70"></div>
        </div>

        {/* Content */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-gold-500 font-medium mb-4 tracking-wide"
          >
            SAVOR THE SPIRIT OF NORFOLK
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6 text-balance"
          >
            Supporting the Hands<br className="hidden sm:block" /> that Feed Norfolk
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-gray-300 text-lg max-w-2xl mx-auto mb-8 leading-relaxed"
          >
            We are a non-profit dedicated to strengthening Norfolk's local culinary community through advocacy, resources, and fostering inclusive gathering spaces for all.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button to="/directory" size="lg">
              Explore Local Restaurants
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button to="/about" variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-navy-900">
              Learn More
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Stats Banner */}
      <section className="bg-navy-900 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {homeStats.map((stat, index) => (
              <ScrollReveal key={index} delay={index * 0.1}>
                <div>
                  <p className="text-gold-500 font-serif text-4xl md:text-5xl font-bold mb-2">
                    <CountUp end={stat.value} />
                  </p>
                  <p className="text-gray-400">
                    {stat.label}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Initiatives Section */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-12">
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy-900 mb-4">
                Recent Initiatives
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Discover how we're making a difference in Norfolk's culinary landscape through community-driven programs.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {initiatives.map((initiative, index) => (
              <ScrollReveal key={index} delay={index * 0.1}>
                <Card hover className="h-full">
                  <Card.Image src={initiative.image} alt={initiative.title} />
                  <Card.Content>
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-full bg-gold-500/10 flex items-center justify-center">
                        <initiative.icon className="w-5 h-5 text-gold-500" />
                      </div>
                      <Card.Title className="mb-0">{initiative.title}</Card.Title>
                    </div>
                    <Card.Description>{initiative.description}</Card.Description>
                    <Link
                      to="/resources"
                      className="inline-flex items-center mt-4 text-gold-600 hover:text-gold-700 font-medium text-sm"
                    >
                      Learn More
                      <ArrowRight className="ml-1 w-4 h-4" />
                    </Link>
                  </Card.Content>
                </Card>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-12">
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy-900 mb-4">
                Voices from Our Community
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Hear from the restaurant owners whose lives have been transformed by digital equity.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <ScrollReveal key={testimonial.id} delay={index * 0.1}>
                <div className="bg-gray-50 rounded-2xl p-6 h-full flex flex-col">
                  <Quote className="w-8 h-8 text-gold-500/30 mb-4" />
                  <blockquote className="text-gray-700 italic mb-6 flex-grow">
                    "{testimonial.quote}"
                  </blockquote>
                  <div className="flex items-center gap-3">
                    <img
                      src={testimonial.authorImage}
                      alt={testimonial.authorName}
                      className="w-12 h-12 rounded-full object-cover"
                      loading="lazy"
                    />
                    <div>
                      <p className="font-semibold text-navy-900">{testimonial.authorName}</p>
                      <p className="text-sm text-gray-500">{testimonial.authorTitle}</p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 md:py-24 bg-gold-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy-900 mb-4">
              Ready to Explore Norfolk's Flavors?
            </h2>
            <p className="text-navy-900/80 mb-8 text-lg">
              Discover the diverse culinary treasures in our community. Every meal supports a local dream.
            </p>
            <Button to="/directory" variant="secondary" size="lg">
              Browse the Directory
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}

export default Home;
