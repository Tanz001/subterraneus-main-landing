import { useReducedMotion } from "framer-motion";
import gateway from "@/assets/site/client-gateway.webp";
import edge from "@/assets/site/client-edge.webp";
import tds from "@/assets/site/client-sweet.webp";
import socket from "@/assets/site/client-socket.webp";
import brightspeed from "@/assets/site/client-brightspeed.webp";

const clients = [
  { src: gateway, name: "Gateway Fiber" },
  { src: edge, name: "Edge Broadband" },
  { src: tds, name: "TDS" },
  { src: socket, name: "Socket" },
  { src: brightspeed, name: "Brightspeed" },
];

function Logo({ src, name }: { src: string; name: string }) {
  return (
    <img src={src} alt={name} className="h-12 w-auto max-w-[180px] object-contain" loading="lazy" />
  );
}

export function Clients() {
  const reduce = useReducedMotion();
  const loop = [...clients, ...clients];

  return (
    <section aria-label="Clients" className="overflow-hidden border-y border-foreground/10 py-12 lg:py-14">
      <div className="container-tight">
        <p className="font-display text-2xl">Some of our clients</p>
      </div>
      {reduce ? (
        <ul className="container-tight mt-8 flex flex-wrap items-center gap-10">
          {clients.map((c) => (
            <li key={c.name} className="flex h-16 items-center">
              <Logo src={c.src} name={c.name} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="marquee marquee-mask mt-8">
          <ul className="marquee-track flex w-max items-center gap-16 pr-16">
            {loop.map((c, i) => (
              <li key={`${c.name}-${i}`} className="flex h-16 items-center">
                <Logo src={c.src} name={i < clients.length ? c.name : ""} />
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
