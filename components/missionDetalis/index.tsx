import { showLaunches } from "@/apicalls/showLunches";
import Image from "next/image";
import { notFound } from "next/navigation";
import { BiCalendar } from "react-icons/bi";
import { CiPlay1 } from "react-icons/ci";

const FetchMissionDetalis = async ({id}:{id:string}) => {
const data  = await showLaunches(id)
if(!data){
  return notFound()
}
 
const launchDate = new Date(data.date_utc).toLocaleDateString("en-US");

  return (
    <div className="mt-8 max-w-2xl mx-auto">
      <div className="bg-white rounded-2xl shadow-md overflow-hidden border border-gray-200 hover:shadow-lg transition">
        
        {/* Image */}
        {data.links?.patch?.large && (
          <div className="relative flex justify-center bg-gray-50 p-6 h-48">
            <Image
              src={data.links.patch.large}
              alt={data.name}
              fill
              sizes="(max-width: 768px) 100vw, 600px"
              className="object-contain p-6"
              priority
            />
          </div>
        )}

        {/* Content */}
        <div className="p-6">
          {/* Title */}
          <h2 className="text-2xl font-bold mb-2">{data.name} <span>{data.flight_number}</span></h2> 

          {/* Status */}
          <div className="flex items-center gap-2 mb-3">
            <span
              className={`px-3 py-1 text-sm rounded-full font-medium ${
                data.success
                  ? "bg-green-100 text-green-700"
                  : "bg-red-100 text-red-700"
              }`}
            >
              {data.success ? "Success" : "Failed"}
            </span>

            {data.upcoming && (
              <span className="px-3 py-1 text-sm rounded-full bg-yellow-100 text-yellow-700">
                Upcoming
              </span>
            )}
          </div>

          {/* Date */}
          <p className="text-gray-500 text-sm mb-4 ">
             <span className="inline-block"> <BiCalendar/></span>{launchDate}
          </p>

          {/* Details */}
          <p className="text-gray-400 leading-relaxed">
            {data.details || "No details available for this mission."}
          </p>

          {/* Extra links */}
          {data.links?.webcast && (
            <a
              href={data.links.webcast}
              target="_blank"
            className="inline-flex items-center gap-2 mt-4 px-3 py-2 bg-blue-600 text-white rounded-md hover:bg-gray-800 transition"
            >
           <CiPlay1 /> Watch Launch
            </a>
          )}
        </div>
      </div>
    </div>
  );
};
   
  


export default FetchMissionDetalis