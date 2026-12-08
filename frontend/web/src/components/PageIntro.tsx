export interface PageIntroProps {
  readonly title: string;
  readonly description: string;
}

/** 内页顶部深绿色标题条（原站 .page-intro）。 */
export default function PageIntro({ title, description }: PageIntroProps) {
  return (
    <div className="page-intro">
      <div className="wrap">
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
    </div>
  );
}
