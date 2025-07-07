import { Users, Tags, Headphones, ServerCog, Shield, Clock } from "lucide-react";
import { motion } from "framer-motion";

export default function ServicesSection() {
  const services = [
    {
      icon: Users,
      title: "Best in Industry Teams",
      description: "Customer delight is our top philosophy. We work only with the best designers & project managers who ensure your journey is smooth & joyful."
    },
    {
      icon: Tags,
      title: "Best Price Guarantee",
      description: "We beat market quotes without compromising on material, craftsmanship, or service. Expect transparent pricing and value that speaks for itself."
    },
    {
      icon: Headphones,
      title: "After Sales Service",
      description: "Our support doesn't end at handover. We're always just a call away, long after your space comes to life."
    },
    {
      icon: ServerCog,
      title: "End to End Execution",
      description: "From layout planning and 3D designs to execution and styling. One team. One commitment. One flawless outcome!"
    },
    {
      icon: Shield,
      title: "Up to 10 Years Warranty",
      description: "We stand behind our work with comprehensive warranty coverage, ensuring your peace of mind for years to come."
    },
    {
      icon: Clock,
      title: "40 Day Timeline Guarantee",
      description: "We finish all modular works in 40 days. If not, we waive off 2% of the project value. No questions asked."
    }
  ];

  return (
    <section id="services" className="py-20 bg-white">
      <div className="container mx-auto px-4 max-w-6xl">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-primary mb-6">
            Our Brand Offerings & Promise
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We deliver comprehensive interior solutions with unmatched quality, service, and value.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 group hover:-translate-y-2"
            >
              <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-secondary/20 transition-colors">
                <service.icon className="text-secondary h-8 w-8" />
              </div>
              <h3 className="font-semibold text-xl text-primary mb-4">
                {service.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
