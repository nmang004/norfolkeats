import { Link } from 'react-router-dom';
import { ArrowRight, Target, Heart, Leaf, Eye, Building2, Globe, Users } from 'lucide-react';
import Button from '../components/ui/Button';
import ScrollReveal from '../components/common/ScrollReveal';
import CountUp from '../components/common/CountUp';
import { teamMembers } from '../data/team';
import { problemStats } from '../data/stats';

function About() {
  const values = [
    {
      icon: Target,
      title: "Digital Equity",
      description: "Technology should empower everyone, not just those who can afford it."
    },
    {
      icon: Heart,
      title: "Cultural Preservation",
      description: "Norfolk's culinary diversity is worth protecting and celebrating."
    },
    {
      icon: Leaf,
      title: "Sustainability",
      description: "Building systems that last, not quick fixes that fade away."
    },
    {
      icon: Eye,
      title: "Transparency",
      description: "Open about our impact, our finances, and our methods."
    }
  ];

  const pillars = [
    {
      icon: Building2,
      title: "The Digital Main Street",
      description: "A central directory where diners discover local gems—searchable, filterable, and always up-to-date.",
      link: "/directory"
    },
    {
      icon: Globe,
      title: "The Framework Service",
      description: "Free professional websites for qualifying restaurants. We handle the tech so owners can focus on food.",
      link: "/resources"
    },
    {
      icon: Users,
      title: "Community Advocacy",
      description: "Events, education, and collective marketing power. Stronger together than apart.",
      link: "/resources"
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-navy-900 py-20 md:py-32 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-full h-full" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23f59e0b' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
          }}></div>
        </div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <p className="text-gold-500 font-medium mb-4 tracking-wide">
              OUR STORY
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6">
              Bridging the Digital Divide, One Restaurant at a Time
            </h1>
            <p className="text-gray-300 text-xl max-w-2xl mx-auto">
              We believe every Norfolk restaurant deserves a seat at the digital table.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy-900 mb-8 text-center">
              Our Mission
            </h2>
            <div className="prose prose-lg max-w-none text-gray-600 leading-relaxed">
              <p className="text-xl mb-6">
                The Norfolk Restaurant Initiative exists to solve a critical problem: while large restaurant chains dominate online searches with polished websites and aggressive marketing, independent restaurants—often family-owned, culturally rich, and deeply rooted in our community—struggle to be found.
              </p>
              <p className="text-xl">
                <strong className="text-navy-900">We're changing that.</strong> By providing free, professional-grade websites and digital tools to Norfolk's independent restaurants, we're leveling the playing field and ensuring that the hands that feed our city can thrive in the digital age.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* The Problem Section */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-12">
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy-900 mb-4">
                The Problem We're Solving
              </h2>
              <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                The digital divide isn't just about technology—it's about economic survival.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-8">
            {problemStats.map((stat, index) => (
              <ScrollReveal key={index} delay={index * 0.1}>
                <div className="bg-white rounded-2xl p-8 shadow-md text-center h-full">
                  <p className="font-serif text-5xl md:text-6xl font-bold text-gold-500 mb-4">
                    <CountUp end={stat.value} />
                  </p>
                  <p className="text-gray-600">
                    {stat.label}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal delay={0.3}>
            <div className="mt-12 bg-navy-900 rounded-2xl p-8 md:p-12 text-center">
              <p className="text-white text-xl md:text-2xl font-serif italic">
                "Every day a local restaurant stays invisible online is a day it loses customers to chains with bigger marketing budgets."
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Our Approach - Three Pillars */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-12">
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy-900 mb-4">
                Our Three-Pillar Approach
              </h2>
              <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                A comprehensive strategy to support Norfolk's restaurant community.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-8">
            {pillars.map((pillar, index) => (
              <ScrollReveal key={index} delay={index * 0.1}>
                <div className="bg-gray-50 rounded-2xl p-8 h-full flex flex-col">
                  <div className="w-14 h-14 rounded-xl bg-gold-500/10 flex items-center justify-center mb-6">
                    <pillar.icon className="w-7 h-7 text-gold-500" />
                  </div>
                  <h3 className="font-serif text-xl font-bold text-navy-900 mb-3">
                    {pillar.title}
                  </h3>
                  <p className="text-gray-600 mb-6 flex-grow">
                    {pillar.description}
                  </p>
                  <Link
                    to={pillar.link}
                    className="inline-flex items-center text-gold-600 hover:text-gold-700 font-medium"
                  >
                    Learn more
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </Link>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 md:py-24 bg-navy-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-12">
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-white mb-4">
                Our Core Values
              </h2>
              <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                The principles that guide everything we do.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <ScrollReveal key={index} delay={index * 0.1}>
                <div className="bg-navy-800/50 rounded-xl p-6 border border-navy-700 h-full">
                  <div className="w-12 h-12 rounded-lg bg-gold-500/10 flex items-center justify-center mb-4">
                    <value.icon className="w-6 h-6 text-gold-500" />
                  </div>
                  <h3 className="font-semibold text-white mb-2">
                    {value.title}
                  </h3>
                  <p className="text-gray-400 text-sm">
                    {value.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-12">
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy-900 mb-4">
                Meet Our Team
              </h2>
              <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                Passionate individuals dedicated to digital equity in Norfolk.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <ScrollReveal key={member.id} delay={index * 0.1}>
                <div className="text-center">
                  <div className="w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden bg-gray-200">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <h3 className="font-semibold text-navy-900 text-lg">
                    {member.name}
                  </h3>
                  <p className="text-gold-600 text-sm mb-2">
                    {member.role}
                  </p>
                  <p className="text-gray-500 text-sm">
                    {member.bio}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-gold-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy-900 mb-4">
              Join the Movement
            </h2>
            <p className="text-navy-900/80 text-lg mb-8 max-w-2xl mx-auto">
              Whether you're a restaurant owner looking for help, a volunteer with skills to share, or a supporter who believes in our mission—there's a place for you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button to="/resources" variant="secondary" size="lg">
                Get a Free Website
              </Button>
              <Button
                to="/donate"
                variant="outline"
                size="lg"
                className="border-navy-900 text-navy-900 hover:bg-navy-900 hover:text-white"
              >
                Support Our Mission
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}

export default About;
