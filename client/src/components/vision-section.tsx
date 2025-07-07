import { Award } from "lucide-react";
import { motion } from "framer-motion";

export default function VisionSection() {
  return (
    <section id="vision" className="py-20 bg-neutral">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="font-playfair text-4xl md:text-5xl font-bold text-primary mb-6">
              Our Vision
            </h2>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              At The Good Carpenters, our mission is to craft extraordinary spaces that embody our clients' unique personalities, seamlessly merging aesthetics with functionality for each project.
            </p>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Our vision is both clear and unwavering: to become India's premier home interiors brand, entirely focused on the needs, emotions, and expectations of homeowners.
            </p>
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center">
                <Award className="text-white h-6 w-6" />
              </div>
              <div>
                <h3 className="font-semibold text-primary">India's Premier Brand</h3>
                <p className="text-gray-600">Focused on homeowner satisfaction</p>
              </div>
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
              src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
              alt="Modern luxury living room interior" 
              className="rounded-2xl shadow-2xl w-full h-auto"
            />
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute -bottom-6 -right-6 w-24 h-24 bg-secondary rounded-full flex items-center justify-center shadow-xl"
            >
              <Award className="text-white h-8 w-8" />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
