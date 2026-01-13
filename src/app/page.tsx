
import TrackCard from "@/components/layout/TrackCard"
import AvailableTrack from "@/components/tracks/AvailableTracks"
import { tracks } from "@/data/track"

const page = () => {
  return (
    <>
      <section className='flex flex-col items-center justify-center min-h-[calc(100vh-8rem)] px-4 -mt-16'>
        <div className='max-w-4xl mx-auto text-center space-y-6'>
          <h1 className='text-4xl md:text-5xl lg:text-6xl font-mono font-bold italic text-gray-900 leading-tight'>
            Start your Tech Journey the Right Way with DevPath
          </h1>
          <p className='text-lg md:text-xl text-gray-600 max-w-2xl mx-auto'>
            A structured roadmap with curated resources for beginners to start their tech journey
          </p>
          <button className='mt-8 px-8 py-4 bg-purple-600 text-white font-semibold rounded-lg hover:bg-purple-700 transition-colors text-lg'>
            Start Learning
          </button>
        </div>
      </section>
      <TrackCard/>
      <section className="py-8 px-4 sm:px-6 md:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-center mb-6 sm:mb-8 text-gray-900">
            Available Tracks
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 items-stretch justify-items-center md:justify-items-stretch">
            {tracks.map((track) => (
              <AvailableTrack key={track.id} track={track} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default page