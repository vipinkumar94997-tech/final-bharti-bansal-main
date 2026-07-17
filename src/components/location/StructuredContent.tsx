import { CheckCircle2, Sparkles } from "lucide-react";

/**
 * Lightweight markdown-ish renderer for location body_content.
 * Supports:
 *   ## Heading         -> H2
 *   ### Subheading     -> H3
 *   - bullet / * bullet -> bullet list with icon
 *   1. numbered        -> numbered list with badge
 *   **bold**           -> bold inline
 *   blank line         -> paragraph break
 */
const renderInline = (text: string) => {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((p, i) =>
    p.startsWith("**") && p.endsWith("**") ? (
      <strong key={i} className="text-foreground font-semibold">{p.slice(2, -2)}</strong>
    ) : (
      <span key={i}>{p}</span>
    )
  );
};

type Block =
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "p"; text: string };

const parse = (src: string): Block[] => {
  const lines = src.replace(/\r\n/g, "\n").split("\n");
  const blocks: Block[] = [];
  let paraBuf: string[] = [];
  let ulBuf: string[] = [];
  let olBuf: string[] = [];

  const flushPara = () => { if (paraBuf.length) { blocks.push({ type: "p", text: paraBuf.join(" ") }); paraBuf = []; } };
  const flushUl = () => { if (ulBuf.length) { blocks.push({ type: "ul", items: ulBuf }); ulBuf = []; } };
  const flushOl = () => { if (olBuf.length) { blocks.push({ type: "ol", items: olBuf }); olBuf = []; } };
  const flushAll = () => { flushPara(); flushUl(); flushOl(); };

  for (const raw of lines) {
    const line = raw.trim();
    if (!line) { flushAll(); continue; }
    if (line.startsWith("### ")) { flushAll(); blocks.push({ type: "h3", text: line.slice(4) }); continue; }
    if (line.startsWith("## ")) { flushAll(); blocks.push({ type: "h2", text: line.slice(3) }); continue; }
    if (/^[-*]\s+/.test(line)) { flushPara(); flushOl(); ulBuf.push(line.replace(/^[-*]\s+/, "")); continue; }
    if (/^\d+\.\s+/.test(line)) { flushPara(); flushUl(); olBuf.push(line.replace(/^\d+\.\s+/, "")); continue; }
    flushUl(); flushOl();
    paraBuf.push(line);
  }
  flushAll();
  return blocks;
};

const StructuredContent = ({ content }: { content: string }) => {
  const blocks = parse(content || "");
  if (!blocks.length) return null;

  return (
    <div className="space-y-5">
      {blocks.map((b, i) => {
        if (b.type === "h2")
          return (
            <h2 key={i} className="font-display text-2xl md:text-3xl font-semibold text-foreground flex items-center gap-2 mt-8 first:mt-0">
              <span className="inline-block w-1.5 h-6 md:h-7 rounded-full bg-primary" />
              {b.text}
            </h2>
          );
        if (b.type === "h3")
          return (
            <h3 key={i} className="font-display text-lg md:text-xl font-semibold text-foreground flex items-center gap-2 mt-5">
              <Sparkles className="w-4 h-4 text-primary shrink-0" />
              {b.text}
            </h3>
          );
        if (b.type === "ul")
          return (
            <ul key={i} className="space-y-2.5">
              {b.items.map((it, j) => (
                <li key={j} className="flex items-start gap-2.5 text-[15px] text-foreground/80 leading-relaxed">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span>{renderInline(it)}</span>
                </li>
              ))}
            </ul>
          );
        if (b.type === "ol")
          return (
            <ol key={i} className="space-y-3">
              {b.items.map((it, j) => (
                <li key={j} className="flex items-start gap-3 text-[15px] text-foreground/80 leading-relaxed">
                  <span className="shrink-0 w-7 h-7 rounded-lg bg-primary/10 text-primary font-semibold text-sm flex items-center justify-center mt-0.5">
                    {j + 1}
                  </span>
                  <span>{renderInline(it)}</span>
                </li>
              ))}
            </ol>
          );
        return (
          <p key={i} className="text-[15px] md:text-base text-foreground/80 leading-relaxed">
            {renderInline(b.text)}
          </p>
        );
      })}
    </div>
  );
};

export default StructuredContent;
