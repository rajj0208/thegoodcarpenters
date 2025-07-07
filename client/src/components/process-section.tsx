import { motion } from "framer-motion";

export default function ProcessSection() {
  const steps = [
    {
      number: 1,
      title: "Book a Free Design Consultation",
      description: "Connect with our senior design lead to discuss your vision and requirements."
    },
    {
      number: 2,
      title: "Personalized Presentation",
      description: "We create a fully personalized presentation to suit your lifestyle & palette."
    },
    {
      number: 3,
      title: "Sign Up Process",
      description: "Like what you see? Sign up with a 10% booking fee to begin your journey."
    },
    {
      number: 4,
      title: "3D Design Options",
      description: "We show you first cut 3D options to select from for your space."
    },
    {
      number: 5,
      title: "Material Selection",
      description: "Select materials you resonate most with from our premium collection."
    },
    {
      number: 6,
      title: "Realistic Visualization",
      description: "With materials finalized, see the realistic version of your dream home."
    },
    {
      number: 7,
      title: "Final Review & Sign-off",
      description: "Review everything done so far & let's sign off on that dream."
    },
    {
      number: 8,
      title: "Project Kickoff",
      description: "Let's give wings to that dream. Pay 40% & shift gears to onsite execution."
    },
    {
      number: 9,
      title: "Onsite Execution",
      description: "Our senior project lead takes the reigns. We kick off onsite works & start production."
    },
    {
      number: 10,
      title: "Production Complete",
      description: "Your modulars are fully produced & first coat paint is done. Pay 50% & bring the furnitures home."
    },
    {
      number: 11,
      title: "Quality Check",
      description: "After 100% completion of installation, we do a detailed quality check to ensure every furniture, every wall & every corner lives up to our quality standards."
    },
    {
      number: 12,
      title: "Dream Home Experience",
      description: "The most exciting part. It's time to experience what you envisioned, for the very first time. Take a full walkthrough of your dream home with us."
    },
    {
      number: 13,
      title: "Final Handover",
      description: "You can now enjoy your home without a worry. At this stage, we will release the final warranty document."
    },
    {
      number: 14,
      title: "Ongoing Support",
      description: "We've got you covered even after you've moved in. Call us anytime & we'll be there to help."
    }
  ];

  return (
    <section id="process" className="py-20 bg-neutral">
      <div className="container mx-auto px-4 max-w-6xl">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-playfair text-4xl md:text-5xl font-bold text-primary mb-6">
            Your Journey With Us
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Bring your dream to life with these simple steps - a comprehensive 14-step process designed for your peace of mind.
          </p>
        </motion.div>

        {/* Process Timeline */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.05 }}
              viewport={{ once: true }}
              className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 group hover:-translate-y-1 border border-gray-100"
            >
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-secondary text-white rounded-full flex items-center justify-center font-bold group-hover:bg-secondary/90 transition-colors">
                  {step.number}
                </div>
                <h3 className="font-semibold text-lg text-primary">{step.title}</h3>
              </div>
              <p className="text-gray-600 leading-relaxed">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
