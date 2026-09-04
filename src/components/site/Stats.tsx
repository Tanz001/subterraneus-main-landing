import { motion } from "framer-motion";

const values = [
  { title: "Less Guesswork", line: "Expose before you dig." },
  { title: "More Visibility", line: "See every crossing and conflict." },
  { title: "Better Results", line: "Keep crews and utilities safe." },
];

export function Stats() {
  return (
    <section id="why" className="bg-primary text-primary-foreground py-16 lg:py-20">
      <div className="container-tight">
        <div className="mb-12 max-w-2xl">
          <h2 className="font-display text-3xl md:text-4xl font-bold uppercase leading-tight">
            Dig smarter. Expose with confidence.
          </h2>
          <p className="mt-3 text-primary-foreground/80 text-lg">
            Underground construction doesn&apos;t have to be a guessing game.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-10">
          {values.map((v, i) => (
            <motion.div
              key={v.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="border-t-2 border-primary-foreground/25 pt-6"
            >
              <div className="text-xs font-mono opacity-60 mb-2">0{i + 1}</div>
              <div className="font-display text-3xl lg:text-4xl font-bold uppercase leading-none">
                {v.title}
              </div>
              <div className="mt-3 text-sm font-medium tracking-wide opacity-85">{v.line}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
