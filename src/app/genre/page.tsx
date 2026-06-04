import VideoGenre from "../../components/genre/VideoGenre";

export default function GenrePage() {
  // const { data: videos, isPending: isVideoLoading } = useQuery({
  //   queryKey: ["videos"],
  //   queryFn: () => getVideos(),
  // });

  // if (!videos) return null;

  // if (isVideoLoading) {
  //   return <VideoLoadingSkeleton />;
  // }

  // const videosData = videos.data.data;

  return (
    <section className="px-5 sm:px-20 md:px-40 bg-black/95">
      <h2>Videos</h2>
      <VideoGenre />
    </section>
  );
}
