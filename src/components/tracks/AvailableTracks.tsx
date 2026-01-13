import Link from "next/link"
import { Track } from "@/types/track"
import { MdOutlineVerified } from "react-icons/md";

interface TrackCardProps{
  track: Track;
}

const AvailableTrack = ({track}:  TrackCardProps) => {
  return (
    <div className="rounded-3xl border border-blue-700 bg-white p-4 sm:p-6 md:p-8 shadow-md hover:shadow-sm h-full flex flex-col w-full max-w-md mx-auto md:max-w-none"> 
        {/**icons */}
        <div className="flex justify-center items-center h-10 w-10 sm:h-12 sm:w-12 rounded-xl text-white bg-indigo-600 text-base sm:text-lg font-bold">
            {track.icon ?? "</>"}
        </div>

        {/**title */}
        <h2 className="mb-1 text-lg sm:text-xl md:text-2xl font-semibold text-gray-900">
          {track.title} ({track.level})
        </h2>

        {/**description */}
        <p className="text-sm sm:text-base md:text-lg text-gray-700 mb-4 sm:mb-6 leading-relaxed">
          {track.description}
        </p>
        {/**features */}
        <ul className="mb-4 sm:mb-6 space-y-1.5 sm:space-y-2 text-xs sm:text-sm text-gray-600">
          <li className="flex items-center gap-1.5">
            <MdOutlineVerified className="shrink-0"/><span>{track.totalLevels} core learning levels</span>
          </li>
          {track.features.map((feature)=> (
            <li key={feature} className="flex items-center gap-1.5"> 
              <MdOutlineVerified className="shrink-0"/> <span>{feature}</span>
            </li>
          ))}
        </ul>

         {/* CTA */}
      <Link
        href={`/tracks/${track.slug}`}
        className="mt-auto inline-flex items-center rounded-lg bg-indigo-600 px-4 py-2 sm:px-6 sm:py-3 text-xs sm:text-sm font-medium text-white transition hover:bg-indigo-700 w-full justify-center"
      >
        View Roadmap →
      </Link>

    </div>
  )
}

export default AvailableTrack