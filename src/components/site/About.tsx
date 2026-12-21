import { motion, useReducedMotion } from "framer-motion";
import crew from "@/assets/site/work-12577.webp";
import { coverage, values } from "@/content/site";

const ease = [0.22, 1, 0.36, 1] as const;

export function About() {
  const reduce = useReducedMotion();

  return (
    <section id="about" className="scroll-mt-24 py-20 lg:py-28">
      <div className="container-tight grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:col-span-5">
          <motion.img
            src={crew}
            alt="Three Subterraneus crew members standing in front of a company truck"
            className="aspect-[4/5] w-full object-cover object-center"
            loading="lazy"
            initial={reduce ? false : { clipPath: "inset(8% 8% 8% 8%)" }}
            whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.9, ease }}
          />
        </div>

        <div className="lg:col-span-7">
          <h2 className="max-w-xl font-display text-4xl leading-[1.08] sm:text-5xl">
            Who We Are
          </h2>
          <div className="mt-8 max-w-xl space-y-5 text-lg leading-relaxed text-foreground/80">
            <p>
              Subterraneus Inc was founded in 2017 as an owner-operated drop construction company
              in Southwest Wisconsin. Today, we have grown to more than 50 employees and service
              partners across WI, MN, MO, and ND. Our mission is simple: support our people and
              deliver the cleanest, highest-quality work to our clients and their communities.
            </p>
            <p>
              Subterraneus Inc is a people-focused underground construction company founded in 2017
              in Southwest Wisconsin. From a small owner-operated team, we’ve grown to over 50
              employees and service partners across the Midwest. We specialize in telecommunications
              construction and infrastructure support for ISPs of all sizes — from local providers
              to major industry leaders.
            </p>
          </div>

          <div className="mt-12 max-w-2xl">
            <p className="text-sm text-muted-foreground">Our Values</p>
            <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-foreground/80">
              At Subterraneus Inc, we believe in putting people first. We support our team with fair
              pay, safety, and a strong work environment, because quality work starts with a strong
              crew. We are committed to delivering clean, precise, and reliable results on every
              project, built on integrity, consistency, and respect for the communities we serve
              across the Midwest.
            </p>
          </div>

          <div className="mt-12 max-w-2xl">
            <p className="text-sm text-muted-foreground">Active locations</p>
            <ul className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {coverage.map((item) => (
                <li
                  key={item.state}
                  className="flex min-h-12 items-center bg-muted px-3 text-sm font-semibold"
                >
                  {item.state}
                </li>
              ))}
            </ul>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-foreground/80">
              We operate across the Midwest with active locations in Wisconsin, Minnesota, Missouri,
              and North Dakota. For larger projects, we may also consider work outside these regions.
            </p>
          </div>

          <dl className="mt-10 grid max-w-2xl gap-x-10 gap-y-8 sm:grid-cols-2">
            {values.map((v) => (
              <div
                key={v.title}
                className="border-t border-foreground/15 pt-4 transition-colors hover:border-primary"
              >
                <dt className="font-display text-2xl">{v.title}</dt>
                <dd className="mt-2 text-[15px] leading-relaxed text-muted-foreground">{v.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
