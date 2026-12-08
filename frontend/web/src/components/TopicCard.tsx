import { Link } from 'react-router-dom';
import type { TopicCardData } from '../data/site';

export interface TopicCardProps {
  readonly topic: TopicCardData;
}

/** 首页六宫格栏目卡（原站 .topic-card）。 */
export default function TopicCard({ topic }: TopicCardProps) {
  return (
    <Link className="topic-card" to={topic.to}>
      <h3>{topic.title}</h3>
      <p>{topic.description}</p>
      <span aria-hidden="true">→</span>
    </Link>
  );
}
