import type { WorkArchitecture as WorkArchitectureKind } from "@/lib/site";

type WorkArchitectureProps = {
  kind: WorkArchitectureKind;
  title: string;
};

const CREAM = "var(--cream)";
const COCOA = "var(--cocoa)";
const COCOA_MUTED = "var(--cocoa-muted)";
const ESPRESSO = "var(--espresso)";
const TERRACOTTA = "var(--terracotta)";

/** Minimal editorial diagram for featured work that has no UI screenshots. */
export function WorkArchitecture({
  kind,
  title,
}: WorkArchitectureProps): React.ReactElement {
  return (
    <figure className="overflow-hidden border border-dashed border-line bg-cream">
      {kind === "pea-maintain-d" ? <PeaDiagram /> : <InternshipDiagram />}
      <figcaption className="label-mono border-t border-dashed border-line px-4 py-2 text-ink-muted">
        {title} · architecture
      </figcaption>
    </figure>
  );
}

function PeaDiagram(): React.ReactElement {
  return (
    <svg
      viewBox="0 0 640 280"
      role="img"
      aria-label="PEA Maintain-D architecture: Next.js, React, and TypeScript web app calling a Go API structured with ports and adapters, backed by PostgreSQL"
      className="h-auto w-full"
    >
      <rect width="640" height="280" fill={CREAM} />
      <DiagramBox
        x={36}
        y={88}
        width={168}
        height={104}
        title="Web app"
        lines={["Next.js", "React · TypeScript"]}
      />
      <Arrow x1={204} x2={248} y={140} />
      <DiagramBox
        x={248}
        y={56}
        width={168}
        height={168}
        title="Go API"
        lines={["Ports", "Adapters", "Domain"]}
      />
      <Arrow x1={416} x2={460} y={140} />
      <DiagramBox
        x={460}
        y={88}
        width={144}
        height={104}
        title="PostgreSQL"
        lines={["Fleet data"]}
      />
    </svg>
  );
}

function InternshipDiagram(): React.ReactElement {
  return (
    <svg
      viewBox="0 0 640 280"
      role="img"
      aria-label="Internship architecture: Worklog in Ruby on Rails, and Tempify with a Next.js frontend and Express.js API"
      className="h-auto w-full"
    >
      <rect width="640" height="280" fill={CREAM} />
      <DiagramBox
        x={40}
        y={56}
        width={250}
        height={168}
        title="Worklog"
        lines={["Ruby on Rails", "Views + backend", "Manday tracking"]}
      />
      <DiagramBox
        x={350}
        y={40}
        width={250}
        height={88}
        title="Tempify"
        lines={["Next.js"]}
      />
      <VerticalArrow x={475} y1={128} y2={156} />
      <DiagramBox
        x={350}
        y={156}
        width={250}
        height={84}
        title="Express.js"
        lines={["Part-time jobs API"]}
      />
    </svg>
  );
}

type DiagramBoxProps = {
  x: number;
  y: number;
  width: number;
  height: number;
  title: string;
  lines: readonly string[];
};

function DiagramBox({
  x,
  y,
  width,
  height,
  title,
  lines,
}: DiagramBoxProps): React.ReactElement {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        rx="4"
        fill={CREAM}
        stroke={ESPRESSO}
        strokeWidth="1.5"
      />
      <text
        x={x + 16}
        y={y + 28}
        fill={TERRACOTTA}
        fontSize="11"
        fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
        letterSpacing="0.08em"
      >
        {title.toUpperCase()}
      </text>
      {lines.map((line, index) => (
        <text
          key={line}
          x={x + 16}
          y={y + 56 + index * 22}
          fill={index === 0 ? COCOA : COCOA_MUTED}
          fontSize="16"
          fontFamily="ui-sans-serif, system-ui, sans-serif"
        >
          {line}
        </text>
      ))}
    </g>
  );
}

type ArrowProps = {
  x1: number;
  x2: number;
  y: number;
};

function Arrow({ x1, x2, y }: ArrowProps): React.ReactElement {
  return (
    <g fill="none" stroke={TERRACOTTA} strokeWidth="1.5">
      <line x1={x1} y1={y} x2={x2 - 6} y2={y} />
      <path d={`M${x2 - 8} ${y - 4} L${x2} ${y} L${x2 - 8} ${y + 4}`} />
    </g>
  );
}

type VerticalArrowProps = {
  x: number;
  y1: number;
  y2: number;
};

function VerticalArrow({ x, y1, y2 }: VerticalArrowProps): React.ReactElement {
  return (
    <g fill="none" stroke={TERRACOTTA} strokeWidth="1.5">
      <line x1={x} y1={y1} x2={x} y2={y2 - 6} />
      <path d={`M${x - 4} ${y2 - 8} L${x} ${y2} L${x + 4} ${y2 - 8}`} />
    </g>
  );
}
