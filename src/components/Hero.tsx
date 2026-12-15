import { motion } from "framer-motion";
import { ArrowDown, Download, Github, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Hero() {
  const scrollToProjects = () => {
    const element = document.querySelector("#projects");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-16">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6">
            Hi, I'm <span className="text-primary">Ahmad Azhar</span>
          </h1>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
          <p className="mb-4 text-lg font-semibold md:text-xl">Software Developer &amp; Entrepreneur</p>
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            Saya mengembangkan aplikasi web, aplikasi Android, dan sistem IoT. Berawal dari membangun bisnis sendiri, saya merancang solusi digital yang dekat dengan kebutuhan usaha dan penggunanya.
          </p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <Button size="lg" onClick={scrollToProjects}>
            View My Work
          </Button>
          <Button size="lg" variant="outline" asChild><a href="/documents/CV-Ahmad-Azhar.pdf" download="CV-Ahmad-Azhar.pdf"><Download className="mr-2 h-4 w-4" aria-hidden="true"/>Download CV</a></Button>
          <div className="flex gap-4">
            <Button variant="outline" size="icon" asChild>
              <a href="https://github.com/ahmdzhaar" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <Github size={20} />
              </a>
            </Button>


            <Button variant="outline" size="icon" asChild>
              <a href="mailto:ahmadazhar855@gmail.com" aria-label="Email">
                <Mail size={20} />
              </a>
            </Button>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }} className="animate-bounce">
          <button onClick={scrollToProjects} className="text-muted-foreground hover:text-foreground transition-colors" aria-label="Scroll down">
            <ArrowDown size={24} />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
