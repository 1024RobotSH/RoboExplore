export type HeadingLike = {
  depth: number;
  slug: string;
  text: string;
};

export type NumberedHeading = HeadingLike & {
  number: string;
};

export function numberHeadings<T extends HeadingLike>(headings: T[]): (T & { number: string })[] {
  const counters = [0, 0, 0, 0, 0, 0, 0];

  return headings
    .filter((heading) => heading.depth > 1)
    .map((heading) => {
      counters[heading.depth] += 1;
      for (let depth = heading.depth + 1; depth < counters.length; depth += 1) {
        counters[depth] = 0;
      }

      const number = counters.slice(2, heading.depth + 1).join('.');

      return {
        ...heading,
        number: heading.depth === 2 ? `${number}.` : number,
      };
    });
}
