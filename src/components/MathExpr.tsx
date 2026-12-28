import type { ReactNode } from "react";

function readBraced(input: string, start: number): [string, number] {
  let depth = 0;
  let i = start;
  while (i < input.length) {
    if (input[i] === "{") depth += 1;
    else if (input[i] === "}") {
      depth -= 1;
      if (depth === 0) {
        return [input.slice(start + 1, i), i + 1];
      }
    }
    i += 1;
  }
  return [input.slice(start + 1), input.length];
}

function parseNodes(input: string, keyPrefix: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  let i = 0;
  let textBuf = "";
  let keyIdx = 0;

  const flushText = () => {
    if (textBuf) {
      nodes.push(<span key={`${keyPrefix}-t${keyIdx++}`}>{textBuf}</span>);
      textBuf = "";
    }
  };

  while (i < input.length) {
    if (input.startsWith("frac{", i)) {
      flushText();
      const [num, afterNum] = readBraced(input, i + 4);
      if (input[afterNum] === "{") {
        const [den, afterDen] = readBraced(input, afterNum);
        const k = `${keyPrefix}-f${keyIdx++}`;
        nodes.push(
          <span key={k} className="math-frac">
            <span className="math-num">{parseNodes(num, `${k}-n`)}</span>
            <span className="math-bar" aria-hidden="true" />
            <span className="math-den">{parseNodes(den, `${k}-d`)}</span>
          </span>,
        );
        i = afterDen;
        continue;
      }
      textBuf += "frac{" + num + "}";
      i = afterNum;
      continue;
    }

    if (input.startsWith("_{", i)) {
      flushText();
      const [sub, afterSub] = readBraced(input, i + 1);
      const k = `${keyPrefix}-sub${keyIdx++}`;
      nodes.push(
        <sub key={k} className="math-sub">
          {parseNodes(sub, k)}
        </sub>,
      );
      i = afterSub;
      continue;
    }

    if (input.startsWith("^{", i)) {
      flushText();
      const [sup, afterSup] = readBraced(input, i + 1);
      const k = `${keyPrefix}-sup${keyIdx++}`;
      nodes.push(
        <sup key={k} className="math-sup">
          {parseNodes(sup, k)}
        </sup>,
      );
      i = afterSup;
      continue;
    }

    if (input[i] === "[") {
      flushText();
      nodes.push(
        <span key={`${keyPrefix}-b${keyIdx++}`} className="math-bracket">
          [
        </span>,
      );
      i += 1;
      continue;
    }

    if (input[i] === "]") {
      flushText();
      nodes.push(
        <span key={`${keyPrefix}-b${keyIdx++}`} className="math-bracket">
          ]
        </span>,
      );
      i += 1;
      continue;
    }

    textBuf += input[i];
    i += 1;
  }

  flushText();
  return nodes;
}

export function MathExpr({ value }: { value: string }) {
  return <span className="math-expr">{parseNodes(value, "m")}</span>;
}
