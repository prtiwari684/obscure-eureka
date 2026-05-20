import markdownStyles from "./markdown-styles.module.css";

type Props = {
  content: string;
};

export function PostBody({ content }: Props) {
  return (
    <article className="prose prose-neutral mx-auto max-w-3xl dark:prose-invert
  prose-headings:font-semibold
  prose-h1:text-4xl
  prose-h2:mt-14 prose-h2:border-b prose-h2:pb-3
  prose-h3:mt-10
  prose-p:leading-8
  prose-li:leading-8
  prose-a:text-amber-700 hover:prose-a:text-amber-800
  prose-strong:text-zinc-900 dark:prose-strong:text-zinc-100
  prose-code:before:content-none prose-code:after:content-none
  prose-pre:rounded-2xl prose-pre:border prose-pre:border-zinc-200
  dark:prose-pre:border-zinc-800
  prose-table:block prose-table:overflow-x-auto">
      <div
        className={markdownStyles["markdown"]}
        dangerouslySetInnerHTML={{ __html: content }}
      />
    </article>
  );
}
