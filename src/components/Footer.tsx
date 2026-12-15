import { motion } from "framer-motion";
import { Github, Mail } from "lucide-react";

export default function Footer() {
  return (
    <motion.footer initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="border-t bg-background py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center">
        <div className="mb-4 md:mb-0">
          <p className="text-muted-foreground">© {new Date().getFullYear()} Ahmad Azhar. All rights reserved.</p>
        </div>
        <div className="flex space-x-4">
          <a href="https://github.com/ahmdzhaar" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors" aria-label="GitHub">
            <Github size={20} />
          </a>


          <a href="mailto:ahmadazhar855@gmail.com" className="text-muted-foreground hover:text-foreground transition-colors" aria-label="Email">
            <Mail size={20} />
          </a>
        </div>
      </div>
    </motion.footer>
  );
}
