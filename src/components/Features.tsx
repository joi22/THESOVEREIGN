import { motion } from 'motion/react';
import { Card, CardContent } from './ui/card';
import { BookOpen, TrendingUp, Crown } from 'lucide-react';

const features = [
  {
    title: "Hidden History",
    description: "Discover the forgotten chapters of our past that shape our present reality. We dig deep into the archives to bring you the truth they don't teach in schools.",
    image: "https://images.unsplash.com/photo-1681566715515-42b2aa04a0c5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbmNpZW50JTIwaGlzdG9yeSUyMGJvb2tzfGVufDF8fHx8MTc2NTUyMTA5Mnww&ixlib=rb-4.1.0&q=80&w=1080",
    icon: BookOpen,
    color: "from-amber-600 to-orange-800",
    link: "https://youtu.be/SI5U6Ewk5XE?si=SIPmQifinUhPifno"
  },
  {
    title: "Economic Truth",
    description: "Navigate the complex world of finance, Bitcoin, and global economics. Learn how to protect your wealth and understand the systems that govern money.",
    image: "https://images.unsplash.com/photo-1707075891510-960cc9ecfcd3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiaXRjb2luJTIwZ29sZCUyMGNvaW5zfGVufDF8fHx8MTc2NTUyMTA5Mnww&ixlib=rb-4.1.0&q=80&w=1080",
    icon: TrendingUp,
    color: "from-yellow-500 to-amber-700",
    link: "https://youtu.be/tCc5CZ3st1o?si=_ZR84PSmov9EBWOk"
  },
  {
    title: "Champion Mindset",
    description: "Forge a mind of steel. Strategy, discipline, and resilience are the tools of the sovereign individual. Master yourself to master your world.",
    image: "https://images.unsplash.com/photo-1603503363848-6952525df449?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibGFjayUyMHdvbWFuJTIwc2l0JTIwdXBzJTIwZml0bmVzc3xlbnwxfHx8fDE3NjU1MjEwOTF8MA&ixlib=rb-4.1.0&q=80&w=1080",
    icon: Crown,
    color: "from-slate-600 to-slate-800",
    link: "https://youtu.be/tJgvYm0IWsw"
  }
];

export const Features = () => {
  return (
    <section id="features" className="py-24 bg-transparent text-white relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-stone-700/20 via-stone-800/80 to-stone-900/95 pointer-events-none" />

      <div className="container px-4 mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-amber-500 mb-4 drop-shadow-md">The Three Pillars</h2>
          <div className="h-1 w-32 bg-gradient-to-r from-transparent via-amber-500 to-transparent mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              onClick={() => feature.link && window.open(feature.link, '_blank')}
            >
              <Card className={`bg-stone-800/80 backdrop-blur-sm border-stone-700 overflow-hidden h-full group relative ${feature.link ? 'cursor-pointer' : 'cursor-default'}`}>
                {/* Futuristic Border Glow */}
                <motion.div 
                  className="absolute inset-0 rounded-xl border-2 border-transparent group-hover:border-amber-500/50 transition-colors duration-300 z-30"
                  whileHover={{ 
                    boxShadow: "0 0 20px rgba(234, 179, 8, 0.3)",
                    scale: 1.02
                  }}
                  transition={{ duration: 0.3 }}
                />
                
                {/* Scanning line effect */}
                <motion.div 
                  className="absolute top-0 left-0 w-full h-1 bg-amber-400 z-40 opacity-0 group-hover:opacity-50 blur-sm"
                  initial={{ y: -10 }}
                  whileHover={{ 
                    y: 400,
                    opacity: [0, 1, 0],
                    transition: { duration: 1.5, repeat: Infinity, ease: "linear" }
                  }}
                />

                <div className="relative h-64 overflow-hidden bg-stone-900">
                  <div className={`absolute inset-0 bg-gradient-to-t ${feature.color} ${feature.title === "Champion Mindset" ? "opacity-10" : "opacity-40 mix-blend-multiply"} z-10`} />
                  <motion.img 
                    src={feature.image} 
                    alt={feature.title} 
                    className={`w-full h-full ${feature.title === "Champion Mindset" ? "object-contain" : "object-cover"}`}
                    whileHover={{ scale: 1.15, rotate: 1 }}
                    transition={{ duration: 0.8 }}
                  />
                  <motion.div 
                    className="absolute top-4 right-4 z-20 bg-stone-900/80 p-3 rounded-full backdrop-blur-sm border border-white/10 shadow-lg"
                    whileHover={{ rotate: 360, backgroundColor: "rgba(251, 191, 36, 0.2)" }}
                    transition={{ duration: 0.5 }}
                  >
                    <feature.icon className="w-6 h-6 text-amber-400" />
                  </motion.div>
                </div>
                
                <CardContent className="p-8 relative z-20">
                   <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-amber-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <h3 className="text-2xl font-bold text-white mb-4 font-serif group-hover:text-amber-400 transition-colors">{feature.title}</h3>
                  <p className="text-stone-300 leading-relaxed text-base group-hover:text-white transition-colors">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};