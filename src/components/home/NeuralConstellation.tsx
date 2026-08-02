import { motion } from "framer-motion";

interface Node {
  id: string;
  x: number;
  y: number;
  r: number;
  delay: number;
}

const nodes: Node[] = [
  { id: "core", x: 200, y: 200, r: 10, delay: 0 },
  { id: "n1", x: 90, y: 110, r: 5, delay: 0.2 },
  { id: "n2", x: 320, y: 90, r: 6, delay: 0.4 },
  { id: "n3", x: 340, y: 240, r: 4, delay: 0.6 },
  { id: "n4", x: 260, y: 330, r: 6, delay: 0.3 },
  { id: "n5", x: 110, y: 300, r: 5, delay: 0.5 },
  { id: "n6", x: 60, y: 210, r: 4, delay: 0.7 },
  { id: "n7", x: 210, y: 60, r: 4, delay: 0.1 },
  { id: "n8", x: 300, y: 330, r: 3, delay: 0.8 },
];

const links: [string, string][] = [
  ["core", "n1"],
  ["core", "n2"],
  ["core", "n3"],
  ["core", "n4"],
  ["core", "n5"],
  ["core", "n6"],
  ["core", "n7"],
  ["core", "n8"],
  ["n1", "n7"],
  ["n2", "n7"],
  ["n2", "n3"],
  ["n4", "n3"],
  ["n4", "n8"],
  ["n5", "n6"],
  ["n1", "n6"],
];

function getNode(id: string) {
  return nodes.find((n) => n.id === id)!;
}

export function NeuralConstellation() {
  return (
    <div
      className="relative mx-auto aspect-square w-full max-w-[440px]"
      aria-hidden="true"
    >
      <div
        className="absolute inset-0 animate-pulse-glow rounded-full blur-3xl"
        style={{ backgroundColor: "hsl(var(--hero-glow) / 0.2)" }}
      />
      <div className="absolute inset-8 animate-spin-slow rounded-full border border-dashed border-border" />

      <svg
        viewBox="0 0 400 400"
        className="relative h-full w-full"
        role="presentation"
      >
        <defs>
          <radialGradient id="core-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#5e5ad4" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#5e5ad4" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="link-gradient" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#5e5ad4" stopOpacity="0.7" />
            <stop offset="100%" stopColor="hsl(var(--hero-secondary))" stopOpacity="0.4" />
          </linearGradient>
        </defs>

        {links.map(([a, b], index) => {
          const from = getNode(a);
          const to = getNode(b);
          return (
            <motion.line
              key={`${a}-${b}`}
              x1={from.x}
              y1={from.y}
              x2={to.x}
              y2={to.y}
              stroke="url(#link-gradient)"
              strokeWidth={1}
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.5 }}
              transition={{
                duration: 1.4,
                delay: 0.4 + index * 0.05,
                ease: "easeOut",
              }}
            />
          );
        })}

        <circle cx={200} cy={200} r={70} fill="url(#core-glow)" />

        {nodes.map((node) => (
          <motion.circle
            key={node.id}
            cx={node.x}
            cy={node.y}
            r={node.r}
            fill={node.id === "core" ? "#5e5ad4" : "hsl(var(--hero-secondary))"}
            initial={{ scale: 0, opacity: 0 }}
            animate={{
              scale: [0, 1.15, 1],
              opacity: 1,
              y: node.id === "core" ? 0 : [0, -6, 0],
            }}
            transition={{
              scale: { duration: 0.6, delay: node.delay },
              opacity: { duration: 0.4, delay: node.delay },
              y: {
                duration: 4 + node.delay * 2,
                repeat: Infinity,
                ease: "easeInOut",
              },
            }}
            style={{ transformOrigin: `${node.x}px ${node.y}px` }}
          />
        ))}
      </svg>
    </div>
  );
}
