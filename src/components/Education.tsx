import { motion } from "framer-motion";
import { GraduationCap, ArrowUpRight, BookOpen } from "lucide-react";
import { education } from "@/data/education";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export default function Education() {
  return <section id="education" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-12 text-center">
      <h2 className="mb-4 text-3xl font-bold md:text-4xl">Pendidikan & Penelitian</h2>
      <p className="mx-auto max-w-2xl text-muted-foreground">Menghubungkan pembelajaran akademik dengan pengalaman bisnis dan pengembangan teknologi.</p>
    </motion.div>
    <div className="grid gap-6 lg:grid-cols-2">
      <Card className="h-full"><CardHeader><GraduationCap className="mb-3 h-8 w-8" aria-hidden="true"/><CardTitle className="text-xl leading-snug">{education.institution}</CardTitle><CardDescription className="text-base">{education.program}</CardDescription></CardHeader><CardContent className="space-y-4"><p className="text-lg font-semibold">{education.period}</p><p className="inline-flex rounded-full border px-3 py-1 text-sm">{education.status}</p><p className="font-semibold">IPK {education.gpa}</p><p className="leading-relaxed text-muted-foreground">{education.description}</p></CardContent></Card>
      <div className="space-y-3">{education.research.map(item => <a key={item.href} href={item.href} target="_blank" rel="noopener noreferrer" className="group flex items-start gap-4 rounded-lg border bg-card p-5 shadow-sm transition-colors hover:bg-muted/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"><BookOpen className="mt-1 h-5 w-5 shrink-0 text-muted-foreground" aria-hidden="true"/><div className="min-w-0 flex-1"><p className="mb-1 text-xs font-medium text-muted-foreground">{item.type} · {item.year}</p><h3 className="font-semibold leading-relaxed">{item.title}</h3></div><ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true"/></a>)}</div>
    </div>
  </section>;
}
