import { Launch } from "@/types";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { BiCalendar } from "react-icons/bi";


type Props = {
  launch: Launch;
  priority?: boolean;
};
const MissionCard = ({ launch, priority = false }: Props ) => {
    const [isImageloaded, setIsImageLoaded] = useState(true);
    const [hasError, setHasError] = useState(false);

  return (
    <Link href={`mission/${launch.id}`}> <div className="border bg-white border-gray-200 h-full rounded-xl p-4 shadow hover:shadow-lg transition">
      {launch.links.patch.small && !hasError ? (
         <div className="relative w-full h-40 mb-4">
           {isImageloaded && (
             <div className="absolute inset-0 flex items-center justify-center bg-gray-100 rounded-lg">
              <div className="w-8 h-8 border-4 border-gray-200 border-t-gray-900 rounded-full animate-spin"></div>
             </div>
           )}
         <Image
           src={launch.links.patch.small}
           alt={launch.name}
           onLoad={() => setIsImageLoaded(false)}
           onError={() => {
             setHasError(true);
             setIsImageLoaded(false);
           }}
           fill
           sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
           className="object-contain"
           priority={priority}
         />
              </div>
      ) : (
        <div className="w-full h-40 flex items-center justify-center bg-gray-100 mb-4 rounded-lg">
          <span className="text-sm text-gray-400">No Image</span>
        </div>
      )}

      <h2 className="font-bold text-lg">{launch.name}</h2>

      <p className="text-sm text-gray-500">
       <span className="inline-block"> <BiCalendar/></span> {new Date(launch.date_utc).toLocaleDateString()}
      </p>

    <span
  className={`inline-block px-2 py-1 text-xs rounded-full font-medium ${
    launch.success
      ? "bg-green-100 text-green-700"
      : "bg-red-100 text-red-700"
  }`}
>
  {launch.success ? "Success" : "Failed"}
</span>
      <p className="text-sm mt-2 text-gray-400 line-clamp-3">
        {launch.details || "No details"}
      </p>
    </div>
    </Link>
   
  );
};

export default MissionCard;
