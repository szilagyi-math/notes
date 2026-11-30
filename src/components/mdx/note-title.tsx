import { renderToString } from 'katex';
import { katexOptions } from '../../../mdx/plugins/katex';

export function NoteTitle({ title }: { title: string }) {
  const parts = title.split(/(?<!\\)\$([^$\n]+)(?<!\\)\$/g);

  return parts.map((part, index) =>
    index % 2 === 0 ? part.replace(/\\\$/g, '$') : (
      <span
        key={index}
        dangerouslySetInnerHTML={{
          __html: renderToString(part, {
            ...katexOptions,
            macros: { ...katexOptions.macros },
            throwOnError: false,
          }),
        }}
      />
    ),
  );
}
