import { motion } from "framer-motion";
import { Mail, Github, MapPin, Instagram, AtSign, Facebook } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function Contact() {
  const handleEmailClick = () => {
    window.location.href = "mailto:ahmadazhar855@gmail.com";
  };

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Get In Touch</h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">I'm always interested in new opportunities and exciting projects. Feel free to reach out if you'd like to work together!</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Mail className="h-5 w-5" />
                Let's Talk
              </CardTitle>
              <CardDescription>I'm always open to discussing new opportunities, projects, or just having a chat about technology.</CardDescription>
            </CardHeader>
            <CardContent>
              <Button onClick={handleEmailClick} className="w-full">
                Send me an email
              </Button>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-5 w-5" />
                Connect With Me
              </CardTitle>
              <CardDescription>Find me on these platforms or reach out directly via email.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-col space-y-2">
                <a href="https://github.com/ahmdzhaar" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
                  <Github size={16} className="shrink-0" />
                  github.com/ahmdzhaar
                </a>


                <a href="https://www.instagram.com/ahmdzhaar/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
                  <Instagram size={16} className="shrink-0" />
                  Instagram · @ahmdzhaar
                </a>
                <a href="https://www.threads.net/@ahmdzhaar" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
                  <AtSign size={16} className="shrink-0" />
                  Threads · @ahmdzhaar
                </a>
                <a href="https://x.com/ahmdzhaar" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" className="shrink-0" aria-hidden="true"><path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.64 7.584H.47l8.6-9.835L0 1.154h7.594l5.243 6.932 6.064-6.933Zm-1.29 19.49h2.039L6.487 3.24H4.3z" /></svg>
                  X · @ahmdzhaar
                </a>
                <a href="https://web.facebook.com/azhar855/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
                  <Facebook size={16} className="shrink-0" />
                  Facebook · Ahmad Azhar
                </a>
                <a href="mailto:ahmadazhar855@gmail.com" className="flex items-center gap-2 break-all text-muted-foreground hover:text-foreground transition-colors">
                  <Mail size={16} />
                  ahmadazhar855@gmail.com
                </a>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
