import { notFound } from 'next/navigation';
import Header from '../../../components/Header';
import Footer from '../../../components/Footer';
import TopicView from '../../../components/TopicView';
import { TOPICS, getTopic, getNeighbors, getRelated } from '../../../lib/topics';

export function generateStaticParams() {
  return TOPICS.map((t) => ({ id: t.id }));
}

export function generateMetadata({ params }) {
  const topic = getTopic(params.id);
  if (!topic) return { title: 'موضوع پیدا نشد' };
  return { title: topic.title, description: topic.tagline };
}

export default function TopicPage({ params }) {
  const topic = getTopic(params.id);
  if (!topic) notFound();
  const neighbors = getNeighbors(topic.id);
  const related = getRelated(topic);

  return (
    <>
      <Header />
      <main>
        <TopicView topic={topic} neighbors={neighbors} related={related} />
      </main>
      <Footer />
    </>
  );
}
