import { Users, Calendar, Megaphone, HandHeart, MessageCircle, Trophy, ArrowRight, Mail } from 'lucide-react';
import { motion } from 'framer-motion';
import Button from '../components/ui/Button';
import ScrollReveal from '../components/common/ScrollReveal';
import { getFeaturedTestimonials } from '../data/testimonials';

function Coalition() {
  const benefits = [
    {
      icon: Calendar,
      title: "Monthly Networking Events",
      description: "Connect with fellow restaurant owners at our regular meetups. Share experiences, challenges, and wins."
    },
    {
      icon: Megaphone,
      title: "Collective Marketing",
      description: "Participate in joint marketing campaigns that amplify your reach beyond what you could do alone."
    },
    {
      icon: HandHeart,
      title: "Peer Support & Mentorship",
      description: "Get advice from experienced restaurateurs who understand your unique challenges."
    },
    {
      icon: MessageCircle,
      title: "Voice in Local Policy",
      description: "Have a seat at the table when decisions affecting local restaurants are made."
    },
    {
      icon: Trophy,
      title: "Featured Spotlights",
      description: "Get featured on NRI platforms, social media, and in our newsletter to reach new customers."
    },
    {
      icon: Users,
      title: "Shared Resources",
      description: "Access vendor discounts, shared equipment, and bulk purchasing opportunities."
    }
  ];

  const upcomingEvents = [
    {
      title: "Monthly Restaurant Owners Meetup",
      date: "First Tuesday of each month",
      location: "Rotating locations in Norfolk",
      description: "Casual networking with fellow restaurant owners"
    },
    {
      title: "Digital Marketing Workshop",
      date: "Coming Soon",
      location: "Virtual",
      description: "Learn to maximize your online presence"
    },
    {
      title: "Norfolk Restaurant Week Planning",
      date: "Coming Soon",
      location: "TBD",
      description: "Coordinate for maximum impact during restaurant week"
    }
  ];

  const testimonials = getFeaturedTestimonials(2);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-navy-900 py-20 md:py-32 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 30m-20 0a20 20 0 1 0 40 0a20 20 0 1 0 -40 0' fill='none' stroke='%23f59e0b' stroke-width='0.5'/%3E%3C/svg%3E")`
          }} />
        </div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gold-500/10 flex items-center justify-center">
              <Users className="w-10 h-10 text-gold-500" />
            </div>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Stronger Together
            </h1>
            <p className="text-gray-300 text-xl max-w-2xl mx-auto mb-8">
              Join Norfolk's community of independent restaurant owners. Share resources, support each other, and grow together.
            </p>
            <Button size="lg" href="#join">
              Join the Coalition
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* What is the Coalition */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center">
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy-900 mb-6">
                What is the NRI Coalition?
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                The NRI Coalition is a community of Norfolk's independent restaurant owners who have come together to support one another. In an industry where margins are thin and competition is fierce, we believe that collaboration is the key to survival. Together, we share knowledge, resources, and collective marketing power to help each member thrive.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-12">
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy-900 mb-4">
                Member Benefits
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Membership is free for all Norfolk independent restaurants. Here's what you get.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, index) => (
              <ScrollReveal key={index} delay={index * 0.1}>
                <div className="bg-white rounded-2xl p-6 h-full shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-12 h-12 rounded-lg bg-gold-500/10 flex items-center justify-center mb-4">
                    <benefit.icon className="w-6 h-6 text-gold-500" />
                  </div>
                  <h3 className="font-semibold text-navy-900 mb-2">{benefit.title}</h3>
                  <p className="text-gray-600 text-sm">{benefit.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Member Testimonials */}
      <section className="py-16 md:py-24 bg-navy-900">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-12">
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-white mb-4">
                What Our Members Say
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <ScrollReveal key={testimonial.id} delay={index * 0.1}>
                <div className="bg-navy-800/50 rounded-2xl p-6 border border-navy-700">
                  <blockquote className="text-gray-300 italic mb-4">
                    "{testimonial.quote}"
                  </blockquote>
                  <div className="flex items-center gap-3">
                    <img
                      src={testimonial.authorImage}
                      alt={testimonial.authorName}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    <div>
                      <p className="text-gold-500 font-semibold text-sm">{testimonial.authorName}</p>
                      <p className="text-gray-500 text-xs">{testimonial.authorTitle}</p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-12">
              <Calendar className="w-10 h-10 text-gold-500 mx-auto mb-4" />
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy-900 mb-4">
                Upcoming Events
              </h2>
            </div>
          </ScrollReveal>

          <div className="space-y-4">
            {upcomingEvents.map((event, index) => (
              <ScrollReveal key={index} delay={index * 0.1}>
                <div className="bg-gray-50 rounded-xl p-6 flex flex-col md:flex-row md:items-center gap-4">
                  <div className="flex-grow">
                    <h3 className="font-semibold text-navy-900">{event.title}</h3>
                    <p className="text-gray-600 text-sm">{event.description}</p>
                  </div>
                  <div className="md:text-right flex-shrink-0">
                    <p className="text-gold-600 font-medium text-sm">{event.date}</p>
                    <p className="text-gray-500 text-sm">{event.location}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* How to Join */}
      <section id="join" className="py-16 md:py-24 bg-gold-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center">
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy-900 mb-4">
                How to Join
              </h2>
              <p className="text-navy-900/80 text-lg mb-8 max-w-2xl mx-auto">
                Joining the coalition is free and easy. If you're a Norfolk independent restaurant owner, you're welcome here.
              </p>

              <div className="bg-navy-900 rounded-2xl p-8 md:p-12 max-w-lg mx-auto">
                <Mail className="w-12 h-12 text-gold-500 mx-auto mb-4" />
                <h3 className="font-serif text-xl font-bold text-white mb-4">
                  Express Your Interest
                </h3>
                <p className="text-gray-400 mb-6">
                  Send us an email with your restaurant name and contact information. We'll add you to our mailing list and invite you to the next meetup.
                </p>
                <Button
                  href="mailto:coalition@norfolkeats.org?subject=Coalition Membership Interest"
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  Email Us to Join
                </Button>
                <p className="text-gray-500 text-sm mt-4">
                  coalition@norfolkeats.org
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-12">
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy-900 mb-4">
                Common Questions
              </h2>
            </div>
          </ScrollReveal>

          <div className="space-y-4">
            <ScrollReveal>
              <div className="bg-gray-50 rounded-xl p-6">
                <h3 className="font-semibold text-navy-900 mb-2">Is there a membership fee?</h3>
                <p className="text-gray-600">No. The NRI Coalition is completely free to join. We're funded by donations and sponsors who believe in supporting local restaurants.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <div className="bg-gray-50 rounded-xl p-6">
                <h3 className="font-semibold text-navy-900 mb-2">Do I need to already have an NRI website?</h3>
                <p className="text-gray-600">No. While many coalition members have NRI websites, membership is open to any independent restaurant in Norfolk.</p>
              </div>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <div className="bg-gray-50 rounded-xl p-6">
                <h3 className="font-semibold text-navy-900 mb-2">How much time commitment is involved?</h3>
                <p className="text-gray-600">It's completely up to you. Some members attend every event, others just stay on the mailing list. Participate as much or as little as works for your schedule.</p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Coalition;
