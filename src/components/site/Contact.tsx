import { motion } from "framer-motion";
import { useState } from "react";
import { ArrowRight, MapPin, Phone, Mail, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

export function Contact() {
  const [loading, setLoading] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.success("Thanks! We'll be in touch within 24 hours.");
      (e.target as HTMLFormElement).reset();
    }, 900);
  };

  return (
    <section
      id="contact"
      className="bg-secondary text-secondary-foreground py-24 lg:py-32 relative overflow-hidden"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-20 -left-10 font-display text-[16vw] font-bold text-white/[0.03] leading-none select-none"
      >
        CONTACT
      </div>

      <div className="container-tight relative grid lg:grid-cols-2 gap-16">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="inline-flex items-center gap-3 mb-6">
            <span className="h-px w-12 bg-primary" />
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">
              Get in touch
            </span>
          </div>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold uppercase leading-[1.05]">
            Ready to expose
            <br />
            what&apos;s <span className="lime-strip">underground?</span>
          </h2>
          <p className="mt-6 text-white/70 text-lg">
            Contact us today to schedule your next daylighting or hydro excavation project.
          </p>

          <div className="mt-10 space-y-5">
            {[
              { icon: MapPin, label: "Office", value: "Janesville, Wisconsin" },
              { icon: Phone, label: "Phone", value: "(573) 235-7828" },
              { icon: Mail, label: "Email", value: "hydro@subterraneus.net" },
              { icon: Clock, label: "Hours", value: "Mon–Fri  ·  7:00 AM – 5:00 PM" },
            ].map((c) => {
              const Icon = c.icon;
              return (
                <div key={c.label} className="flex items-center gap-4 group">
                  <div className="h-12 w-12 flex items-center justify-center border border-white/15 group-hover:bg-primary group-hover:border-primary group-hover:text-primary-foreground transition-colors">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-widest text-white/50">{c.label}</div>
                    <div className="text-white font-medium">{c.value}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>

        <motion.form
          onSubmit={onSubmit}
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="bg-white/[0.04] border border-white/10 p-8 lg:p-10 backdrop-blur-sm"
        >
          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <Label htmlFor="first" className="text-white/70 text-xs uppercase tracking-widest">
                First name
              </Label>
              <Input
                id="first"
                required
                className="mt-2 bg-transparent border-0 border-b border-white/20 rounded-none px-0 h-12 text-white focus-visible:ring-0 focus-visible:border-primary"
              />
            </div>
            <div>
              <Label htmlFor="last" className="text-white/70 text-xs uppercase tracking-widest">
                Last name
              </Label>
              <Input
                id="last"
                required
                className="mt-2 bg-transparent border-0 border-b border-white/20 rounded-none px-0 h-12 text-white focus-visible:ring-0 focus-visible:border-primary"
              />
            </div>
          </div>
          <div className="mt-5">
            <Label htmlFor="email" className="text-white/70 text-xs uppercase tracking-widest">
              Email
            </Label>
            <Input
              id="email"
              type="email"
              required
              className="mt-2 bg-transparent border-0 border-b border-white/20 rounded-none px-0 h-12 text-white focus-visible:ring-0 focus-visible:border-primary"
            />
          </div>
          <div className="mt-5">
            <Label htmlFor="phone" className="text-white/70 text-xs uppercase tracking-widest">
              Phone
            </Label>
            <Input
              id="phone"
              className="mt-2 bg-transparent border-0 border-b border-white/20 rounded-none px-0 h-12 text-white focus-visible:ring-0 focus-visible:border-primary"
            />
          </div>
          <div className="mt-5">
            <Label htmlFor="msg" className="text-white/70 text-xs uppercase tracking-widest">
              Project details
            </Label>
            <Textarea
              id="msg"
              rows={4}
              required
              placeholder="Daylighting, HDD support, emergency exposure…"
              className="mt-2 bg-transparent border-0 border-b border-white/20 rounded-none px-0 text-white placeholder:text-white/30 focus-visible:ring-0 focus-visible:border-primary resize-none"
            />
          </div>

          <Button
            type="submit"
            disabled={loading}
            size="lg"
            className="mt-8 w-full bg-primary text-primary-foreground hover:bg-primary/90 rounded-none h-14 font-semibold tracking-wider uppercase"
          >
            {loading ? "Sending..." : "Schedule Project"}
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </motion.form>
      </div>
    </section>
  );
}
