import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { TrackDetailPage } from "@/components/site/track-detail-page";
import { getLearningTrack, learningTracks } from "@/data/tracks";

type TrackRouteProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return learningTracks.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: TrackRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const track = getLearningTrack(slug);

  if (!track) return { title: "Track not found" };

  return {
    title: track.title,
    description: track.introduction,
  };
}

export default async function LearningTrackPage({ params }: TrackRouteProps) {
  const { slug } = await params;
  const track = getLearningTrack(slug);

  if (!track) notFound();

  return <TrackDetailPage track={track} />;
}
