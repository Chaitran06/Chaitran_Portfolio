/**
 * Schematic of an LLM system (illustrative): a LangGraph agent that routes a query to hybrid
 * retrieval (RAG) or MCP tools, loops on tool results, then generates an answer.
 */
const INK = "#20231F";
const FOREST = "#304C3C";
const TERRA = "#AD452D";
const SAGE = "#E3E7DC";
const RULE = "#C9CBC0";
const STONE = "#5B6057";
const PAPER = "#FBFAF6";
const MONO = "IBM Plex Mono, monospace";
const SANS = "Inter, sans-serif";

type NodeProps = { cx: number; y: number; w: number; title: string; sub?: string; fill: string; stroke: string; color?: string };

function Node({ cx, y, w, title, sub, fill, stroke, color = INK }: NodeProps) {
  const h = sub ? 36 : 28;
  return (
    <g>
      <rect x={cx - w / 2} y={y} width={w} height={h} fill={fill} stroke={stroke} strokeWidth="1.2" />
      <text x={cx} y={y + (sub ? 16 : 18.5)} textAnchor="middle" fontFamily={SANS} fontSize="12" fontWeight="600" fill={color}>
        {title}
      </text>
      {sub && (
        <text x={cx} y={y + 28} textAnchor="middle" fontFamily={MONO} fontSize="8" fill={color === INK ? STONE : color}>
          {sub}
        </text>
      )}
    </g>
  );
}

export default function SystemFigure() {
  return (
    <figure className="md:sticky md:top-28">
      <div className="border border-rule bg-[#fbfaf6] p-4">
        <svg
          viewBox="0 0 240 318"
          className="h-auto w-full"
          role="img"
          aria-label="Schematic: a query goes to a LangGraph agent, which routes to hybrid retrieval or MCP tools, then an LLM generates the answer"
        >
          <defs>
            <marker id="arr" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M0,0 L8,4 L0,8 Z" fill={INK} />
            </marker>
            <marker id="arr-t" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M0,0 L8,4 L0,8 Z" fill={TERRA} />
            </marker>
          </defs>

          {/* faint grid, like graph paper */}
          {Array.from({ length: 11 }, (_, i) => (
            <line key={`v${i}`} x1={i * 24} y1="0" x2={i * 24} y2="318" stroke={RULE} strokeWidth="0.3" opacity="0.6" />
          ))}
          {Array.from({ length: 14 }, (_, i) => (
            <line key={`h${i}`} x1="0" y1={i * 24} x2="240" y2={i * 24} stroke={RULE} strokeWidth="0.3" opacity="0.6" />
          ))}

          {/* edges */}
          <g stroke={INK} strokeWidth="1" fill="none">
            <line x1="120" y1="40" x2="120" y2="70" markerEnd="url(#arr)" />
            <line x1="104" y1="106" x2="76" y2="146" markerEnd="url(#arr)" />
            <line x1="136" y1="106" x2="164" y2="146" markerEnd="url(#arr)" />
            <line x1="84" y1="182" x2="108" y2="222" markerEnd="url(#arr)" />
            <line x1="34" y1="182" x2="34" y2="200" strokeDasharray="2 2" stroke="#5B6057" />
            <line x1="120" y1="258" x2="120" y2="282" markerEnd="url(#arr)" />
          </g>
          {/* tool loop back to the agent */}
          <path d="M214,146 C232,110 214,86 172,86" fill="none" stroke={TERRA} strokeWidth="1.1" strokeDasharray="4 3" markerEnd="url(#arr-t)" />
          <text x="196" y="104" fontFamily={MONO} fontSize="7.5" fill={TERRA}>loop</text>

          {/* nodes */}
          <Node cx={120} y={12} w={84} title="Query" fill={INK} stroke={INK} color="#F7F5EF" />
          <Node cx={120} y={70} w={104} title="Agent" sub="LangGraph · router" fill={PAPER} stroke={FOREST} />
          <Node cx={64} y={146} w={96} title="Retrieve" sub="dense + BM25" fill={PAPER} stroke={INK} />
          <Node cx={176} y={146} w={96} title="Tools" sub="MCP · APIs" fill={PAPER} stroke={INK} />
          <Node cx={120} y={222} w={104} title="LLM" sub="grounded generation" fill={SAGE} stroke={FOREST} color={FOREST} />
          <Node cx={120} y={282} w={84} title="Answer" fill={FOREST} stroke={FOREST} color="#F7F5EF" />

          {/* vector store marker */}
          <g transform="translate(24 200)">
            <ellipse cx="10" cy="3" rx="10" ry="3" fill={PAPER} stroke={STONE} strokeWidth="0.8" />
            <path d="M0,3 V15 A10,3 0 0 0 20,15 V3" fill={PAPER} stroke={STONE} strokeWidth="0.8" />
            <text x="10" y="30" textAnchor="middle" fontFamily={MONO} fontSize="7.5" fill={STONE}>vector DB</text>
          </g>
        </svg>
        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[10.5px] text-stone">
          <span className="flex items-center gap-1.5">
            <span className="inline-block w-3.5 border-t border-ink" /> Flow
          </span>
          <span className="flex items-center gap-1.5">
            <span className="inline-block w-3.5 border-t-[1.5px] border-dashed border-terra" /> Tool loop
          </span>
        </div>
      </div>
    </figure>
  );
}
