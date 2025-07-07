import { Check } from "lucide-react";
import { motion } from "framer-motion";

export default function FacilitySection() {
  const features = [
    "Automated panel processing lines",
    "Advanced CNC technology",
    "Consistent quality assurance",
    "Faster production timelines"
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="font-playfair text-4xl md:text-5xl font-bold text-primary mb-6">
              Our Inhouse Facility
            </h2>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              Equipped with advanced European machinery, our 25,000 sq. ft. manufacturing facility is purpose-built to deliver high-quality modular furniture at scale with precision and efficiency.
            </p>
            <div className="space-y-4">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-center space-x-3"
                >
                  <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center">
                    <Check className="text-white h-4 w-4" />
                  </div>
                  <span className="text-gray-700">{feature}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <img 
              src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
              alt="Modern manufacturing facility with advanced machinery" 
              className="rounded-2xl shadow-2xl w-full h-auto"
            />
            <motion.div 
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-6 -left-6 bg-secondary text-white p-4 rounded-xl shadow-lg"
            >
              <div className="text-center">
                <div className="text-2xl font-bold">25,000</div>
                <div className="text-sm">sq. ft.</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
