import { motion } from "motion/react";
import { Camera, MapPin, Music, Star } from "lucide-react";

const memories = [
  {
    title: "The Beach Trip",
    description: "Remember that sunset? Best day ever.",
    icon: <Camera className="w-6 h-6" />,
    color: "from-blue-500 to-cyan-400",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800&auto=format&fit=crop"
  },
  {
    title: "Late Night Pizza",
    description: "3 AM deep talks and extra cheese.",
    icon: <Music className="w-6 h-6" />,
    color: "from-orange-500 to-red-400",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=800&auto=format&fit=crop"
  },
  {
    title: "Road Trip Adventure",
    description: "Getting lost was part of the fun.",
    icon: <MapPin className="w-6 h-6" />,
    color: "from-green-500 to-emerald-400",
    image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=800&auto=format&fit=crop"
  },
  {
    title: "Concert Night",
    description: "Losing our voices singing along.",
    icon: <Star className="w-6 h-6" />,
    color: "from-purple-500 to-pink-400",
    image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?q=80&w=800&auto=format&fit=crop"
  }
];

export const MemoriesSection = () => {
  return (
    <section id="memories" className="py-24 px-4 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="text-4xl md:text-6xl font-bold mb-4">Our Fun Memories</h2>
        <div className="w-24 h-1 bg-neon-pink mx-auto rounded-full" />
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {memories.map((memory, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -10 }}
            className="glass rounded-3xl overflow-hidden group"
          >
            <div className="relative h-48 overflow-hidden">
              <img
                src={memory.image}
                alt={memory.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className={`absolute inset-0 bg-gradient-to-t ${memory.color} opacity-20`} />
            </div>
            <div className="p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 rounded-lg bg-white/10 text-neon-cyan">
                  {memory.icon}
                </div>
                <h3 className="text-xl font-semibold">{memory.title}</h3>
              </div>
              <p className="text-white/60 font-light">{memory.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
