import { FileText, CheckCircle, Clock, Users, Rocket, Globe, Menu, MapPin, Star, HelpCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import Button from '../components/ui/Button';
import ScrollReveal from '../components/common/ScrollReveal';

function Apply() {
  const eligibility = [
    "Located in Norfolk, Virginia",
    "Independent or family-owned (not a franchise or chain)",
    "Currently without a professional website",
    "Committed to keeping your information up-to-date"
  ];

  const whatYouGet = [
    { icon: Globe, title: "Professional Website", description: "A beautiful, mobile-friendly website that showcases your restaurant" },
    { icon: Menu, title: "Digital Menu", description: "Your menu digitized and easy to update—no more PDF uploads" },
    { icon: MapPin, title: "Directory Listing", description: "Featured placement in the Norfolk Restaurant Directory" },
    { icon: Star, title: "Ongoing Support", description: "Our team is here to help with updates and questions" }
  ];

  const process = [
    { step: 1, title: "Apply", description: "Fill out a quick application form (5 minutes)", icon: FileText },
    { step: 2, title: "Review", description: "Our team reviews your application (1-2 weeks)", icon: Clock },
    { step: 3, title: "Connect", description: "We reach out to gather your restaurant info", icon: Users },
    { step: 4, title: "Build", description: "Volunteers create your custom website", icon: Globe },
    { step: 5, title: "Launch", description: "Go live and start getting found online!", icon: Rocket }
  ];

  const faqs = [
    {
      question: "How long does the process take?",
      answer: "From application to launch, most restaurants go live within 4-6 weeks. This depends on how quickly we can gather your information and photos."
    },
    {
      question: "Is this really free?",
      answer: "Yes! NRI is a 501(c)(3) nonprofit. We provide websites completely free of charge—no hidden fees, no catch."
    },
    {
      question: "Do I need any technical skills?",
      answer: "Not at all. We handle all the technical work. You just need to provide your menu, photos, and basic business information."
    },
    {
      question: "What if I already have social media?",
      answer: "Great! We'll integrate your social media links. But a dedicated website helps you appear in Google searches and gives customers more detailed information."
    },
    {
      question: "Can I update my website after it's built?",
      answer: "Yes! We'll show you how to request updates, or you can contact us anytime to make changes to your menu, hours, or photos."
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-gold-500 to-gold-600 py-20 md:py-32">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-navy-900 mb-6">
              Get Your Free Restaurant Website
            </h1>
            <p className="text-navy-900/80 text-xl max-w-2xl mx-auto mb-8">
              Join 50+ Norfolk restaurants who've leveled up their digital presence—completely free.
            </p>
            <Button variant="secondary" size="lg" href="#application-form">
              Start Your Application
            </Button>
          </motion.div>
        </div>
      </section>

      {/* What You Get */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-12">
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy-900 mb-4">
                What You'll Receive
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Everything you need to establish a professional online presence.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whatYouGet.map((item, index) => (
              <ScrollReveal key={index} delay={index * 0.1}>
                <div className="bg-gray-50 rounded-2xl p-6 h-full">
                  <div className="w-12 h-12 rounded-lg bg-gold-500/10 flex items-center justify-center mb-4">
                    <item.icon className="w-6 h-6 text-gold-500" />
                  </div>
                  <h3 className="font-semibold text-navy-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600 text-sm">{item.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Eligibility */}
      <section className="py-16 md:py-24 bg-navy-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-12">
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-white mb-4">
                Eligibility Requirements
              </h2>
              <p className="text-gray-400">
                Make sure you meet these criteria before applying.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 gap-4">
            {eligibility.map((item, index) => (
              <ScrollReveal key={index} delay={index * 0.1}>
                <div className="flex items-start gap-3 bg-navy-800/50 rounded-xl p-4">
                  <CheckCircle className="w-5 h-5 text-gold-500 flex-shrink-0 mt-0.5" />
                  <span className="text-white">{item}</span>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* The Process */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-12">
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy-900 mb-4">
                How It Works
              </h2>
              <p className="text-gray-600">
                From application to launch in five simple steps.
              </p>
            </div>
          </ScrollReveal>

          <div className="relative">
            {/* Connection line */}
            <div className="hidden md:block absolute top-1/2 left-0 right-0 h-0.5 bg-gold-500/30 -translate-y-1/2" />

            <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
              {process.map((item, index) => (
                <ScrollReveal key={index} delay={index * 0.1}>
                  <div className="relative text-center">
                    <div className="relative z-10 w-16 h-16 mx-auto mb-4 rounded-full bg-gold-500 flex items-center justify-center shadow-lg">
                      <item.icon className="w-7 h-7 text-navy-900" />
                    </div>
                    <span className="inline-block bg-navy-900 text-white text-xs font-bold px-2 py-1 rounded-full mb-2">
                      Step {item.step}
                    </span>
                    <h3 className="font-semibold text-navy-900 mb-1">{item.title}</h3>
                    <p className="text-gray-600 text-sm">{item.description}</p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Application Form CTA */}
      <section id="application-form" className="py-16 md:py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="bg-navy-900 rounded-2xl p-8 md:p-12 text-center">
              <FileText className="w-12 h-12 text-gold-500 mx-auto mb-6" />
              <h2 className="font-serif text-2xl md:text-3xl font-bold text-white mb-4">
                Ready to Get Started?
              </h2>
              <p className="text-gray-400 mb-8">
                Our application takes just 5 minutes to complete. We'll review your submission and reach out within 1-2 weeks.
              </p>
              <Button
                href="https://forms.google.com"
                target="_blank"
                rel="noopener noreferrer"
                size="lg"
              >
                Open Application Form
              </Button>
              <p className="text-gray-500 text-sm mt-4">
                Opens in a new tab • Powered by Google Forms
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="text-center mb-12">
              <HelpCircle className="w-10 h-10 text-gold-500 mx-auto mb-4" />
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy-900 mb-4">
                Frequently Asked Questions
              </h2>
            </div>
          </ScrollReveal>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <ScrollReveal key={index} delay={index * 0.05}>
                <div className="bg-white rounded-xl p-6 shadow-sm">
                  <h3 className="font-semibold text-navy-900 mb-2">{faq.question}</h3>
                  <p className="text-gray-600">{faq.answer}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="py-12 bg-navy-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-400">
            Have questions about the application process?
            <br />
            Email us at{' '}
            <a href="mailto:apply@norfolkeats.org" className="text-gold-500 hover:text-gold-400">
              apply@norfolkeats.org
            </a>
          </p>
        </div>
      </section>
    </div>
  );
}

export default Apply;
