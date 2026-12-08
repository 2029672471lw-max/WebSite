export interface ArticleCardProps {
  readonly title: string;
  readonly description: string;
}

/** 三列/四列栅格里的普通小节（原站 <article><h3><p>）。 */
export default function ArticleCard({ title, description }: ArticleCardProps) {
  return (
    <article>
      <h3>{title}</h3>
      <p>{description}</p>
    </article>
  );
}
