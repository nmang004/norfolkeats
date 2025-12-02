import { Globe, FileText, Users, Download, ArrowRight } from 'lucide-react';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';

function Resources() {
  const toolkitItems = [
    {
      icon: Globe,
      title: "Free Website Hosting",
      description: "Get a professional, mobile-friendly website built and hosted at no cost. We handle the technical work so you can focus on your food."
    },
    {
      icon: FileText,
      title: "Menu Digitization",
      description: "Transform your paper menu into a beautiful, searchable online menu. Easy to update, accessible to all customers."
    },
    {
      icon: Users,
      title: "Community Advocacy",
      description: "Join a network of restaurant owners supporting each other. Access workshops, events, and collective marketing opportunities."
    }
  ];

  const downloads = [
    {
      name: "NRI Partner Window Decal",
      description: "Display your partnership proudly",
      type: "PDF",
      size: "2.4 MB"
    },
    {
      name: "Social Media Kit",
      description: "Ready-to-post graphics for Instagram & Facebook",
      type: "ZIP",
      size: "15 MB"
    },
    {
      name: "Press Kit",
      description: "Share our story with local media",
      type: "PDF",
      size: "4.1 MB"
    }
  ];

  const donationBreakdown = [
    { label: "Website Development & Hosting", percentage: 50, color: "bg-gold-500" },
    { label: "Marketing for Restaurants", percentage: 25, color: "bg-navy-900" },
    { label: "Community Events", percentage: 15, color: "bg-gold-400" },
    { label: "Operations", percentage: 10, color: "bg-navy-700" }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-navy-900 to-navy-800 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="font-serif text-4xl md:text-5xl font-bold text-white mb-4">
                Restaurant Resources
              </h1>
              <p className="text-gray-300 text-lg mb-8">
                Everything you need to thrive in the digital age—completely free.
              </p>
              <Button to="/apply" size="lg">
                Get Started Today
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop"
                alt="Restaurant owner using tablet"
                className="rounded-xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* NRI Toolkit Section */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy-900 mb-4">
              The NRI Toolkit
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our suite of free resources designed to help Norfolk's independent restaurants succeed in the modern marketplace.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {toolkitItems.map((item, index) => (
              <Card key={index} className="text-center p-8">
                <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-gold-500/10 flex items-center justify-center">
                  <item.icon className="w-8 h-8 text-gold-500" />
                </div>
                <h3 className="font-serif text-xl font-semibold text-navy-900 mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-600">
                  {item.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="apply" className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Get Your Free Website */}
            <div className="bg-gold-500 rounded-2xl p-8 md:p-10 text-center">
              <h3 className="font-serif text-2xl md:text-3xl font-bold text-navy-900 mb-4">
                Get Your Free Website
              </h3>
              <p className="text-navy-900/80 mb-6">
                Takes less than 5 minutes. No technical skills required.
              </p>
              <Button variant="secondary" size="lg" to="/apply">
                Apply Now
              </Button>
            </div>

            {/* Join the Coalition */}
            <div className="bg-navy-900 rounded-2xl p-8 md:p-10 text-center">
              <h3 className="font-serif text-2xl md:text-3xl font-bold text-white mb-4">
                Join the Coalition
              </h3>
              <p className="text-gray-300 mb-6">
                Connect with fellow restaurant owners in Norfolk.
              </p>
              <Button size="lg" to="/coalition">
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Downloads Section */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy-900 mb-4">
              Marketing Resources
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Download free assets to help promote your partnership with NRI.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {downloads.map((download, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 border border-gray-200 hover:border-gold-500 hover:shadow-md transition-all duration-200 cursor-pointer group"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-lg bg-navy-900/5 flex items-center justify-center">
                    <Download className="w-6 h-6 text-navy-900" />
                  </div>
                  <span className="text-xs font-medium text-gray-500 bg-gray-100 px-2 py-1 rounded">
                    {download.type} • {download.size}
                  </span>
                </div>
                <h3 className="font-semibold text-navy-900 mb-1 group-hover:text-gold-600 transition-colors">
                  {download.name}
                </h3>
                <p className="text-sm text-gray-500">
                  {download.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Donations Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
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
                      <div
                        className={`h-full ${item.color} rounded-full transition-all duration-500`}
                        style={{ width: `${item.percentage}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Pie Chart Visualization */}
            <div className="flex justify-center">
              <div className="relative w-64 h-64">
                <svg viewBox="0 0 100 100" className="transform -rotate-90">
                  {/* 50% - Gold */}
                  <circle
                    cx="50" cy="50" r="40"
                    fill="transparent"
                    stroke="#f59e0b"
                    strokeWidth="20"
                    strokeDasharray="125.6 125.6"
                    strokeDashoffset="0"
                  />
                  {/* 25% - Navy */}
                  <circle
                    cx="50" cy="50" r="40"
                    fill="transparent"
                    stroke="#0f172a"
                    strokeWidth="20"
                    strokeDasharray="62.8 188.4"
                    strokeDashoffset="-125.6"
                  />
                  {/* 15% - Light Gold */}
                  <circle
                    cx="50" cy="50" r="40"
                    fill="transparent"
                    stroke="#fbbf24"
                    strokeWidth="20"
                    strokeDasharray="37.7 213.5"
                    strokeDashoffset="-188.4"
                  />
                  {/* 10% - Navy Light */}
                  <circle
                    cx="50" cy="50" r="40"
                    fill="transparent"
                    stroke="#334155"
                    strokeWidth="20"
                    strokeDasharray="25.1 226"
                    strokeDashoffset="-226.1"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <p className="text-3xl font-bold text-navy-900">100%</p>
                    <p className="text-sm text-gray-500">Transparency</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Resources;
