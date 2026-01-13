import { FaCode } from "react-icons/fa6"
import { GoStack } from "react-icons/go";
import { FaBookOpen } from "react-icons/fa";


const TrackCard = () => {
  return (
    <div className="bg-gray-50 w-full py-4 px-4 sm:px-6 md:px-8"> 
      <div className="max-w-7xl mx-auto">
        <h1 className="font-bold text-2xl sm:text-3xl text-center mt-3 mb-4 sm:mb-6"> How it works</h1>

        <div className="flex flex-col sm:flex-row flex-wrap justify-center items-stretch gap-4 sm:gap-6 md:gap-8">

          <div className="flex flex-col gap-2 items-center justify-start flex-1 min-w-[250px] max-w-[350px] mx-auto sm:mx-0">
            <GoStack className="text-3xl sm:text-4xl shrink-0"/>
            <p className="font-bold text-lg sm:text-xl">1. Choose a track</p>
            <p className="text-xs sm:text-sm text-gray-600 text-center leading-relaxed">Start with our Frontend Development track designed specifically for beginners</p>
          </div>

          <div className="flex flex-col gap-2 items-center justify-start flex-1 min-w-[250px] max-w-[350px] mx-auto sm:mx-0">
            <FaCode className="text-3xl sm:text-4xl shrink-0"/>
            <p className="font-bold text-lg sm:text-xl">2. Follow the roadmap</p>
            <p className="text-xs sm:text-sm text-gray-600 text-center leading-relaxed">Learn step-by-step through carefully structured levels and topics</p>
          </div>

          <div className="flex flex-col gap-2 items-center justify-start flex-1 min-w-[250px] max-w-[350px] mx-auto sm:mx-0">
            <FaBookOpen className="text-3xl sm:text-4xl shrink-0"/>
            <p className="font-bold text-lg sm:text-xl">3. Learn with resources</p>
            <p className="text-xs sm:text-sm text-gray-600 text-center leading-relaxed">Access curated videos and PDFs for each topic</p>
          </div>

        </div>
      </div>
    </div>
  )
}

export default TrackCard