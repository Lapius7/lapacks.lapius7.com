"use client";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeRaw from "rehype-raw";
import rehypeSanitize, { defaultSchema } from "rehype-sanitize";
import rehypeSlug from "rehype-slug";
import { remarkAlerts } from "@/lib/remark-alerts";
import { motion } from "motion/react";

// README の HTML は GitHub と同じ範囲だけを通す
const schema = { ...defaultSchema, attributes: { ...defaultSchema.attributes, source: ["srcSet", "media"], div: [...(defaultSchema.attributes?.div ?? []), ["className", /^alert(-\w+)?$/]], p: [["className", "alert-title"]] } };

export function Doc({ source }: { source: string }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", duration: 0.4, bounce: 0 }}
      className="prose-doc"
    >
      <Markdown remarkPlugins={[remarkGfm, remarkAlerts]} rehypePlugins={[rehypeRaw, [rehypeSanitize, schema], rehypeSlug]}>
        {source}
      </Markdown>
    </motion.article>
  );
}
