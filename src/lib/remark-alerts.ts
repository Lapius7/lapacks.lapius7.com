// GitHub の「> [!NOTE]」などの注意書きを、見出しつきの囲みにする
const LABEL: Record<string, string> = { note: "Note", tip: "Tip", important: "Important", warning: "Warning", caution: "Caution" };

type Node = { type: string; value?: string; children?: Node[]; data?: { hName?: string; hProperties?: Record<string, string> } };

function visit(node: Node) {
  const first = node.type === "blockquote" ? node.children?.[0] : undefined;
  const text = first?.type === "paragraph" ? first.children?.[0] : undefined;
  const m = text?.type === "text" ? /^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\][ \t]*(?:\n|$)/i.exec(text.value ?? "") : null;
  if (m && first && text) {
    const kind = m[1].toLowerCase();
    text.value = text.value!.slice(m[0].length);
    if (!text.value) first.children!.shift();
    if (first.children![0]?.type === "break") first.children!.shift();
    if (!first.children!.length) node.children!.shift();
    node.children!.unshift({ type: "paragraph", data: { hProperties: { className: "alert-title" } }, children: [{ type: "text", value: LABEL[kind] }] });
    node.data = { hName: "div", hProperties: { className: `alert alert-${kind}` } };
  }
  node.children?.forEach(visit);
}

export const remarkAlerts = () => (tree: unknown) => visit(tree as Node);
