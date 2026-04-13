
const SkeletonCard = () => {
  return (
    <div className="border border-gray-200 rounded-xl p-4 shadow animate-pulse">
      
      {/* Image skeleton */}
      <div className="w-full h-40 bg-gray-300 rounded mb-4" />

      {/* Title */}
      <div className="h-4 bg-gray-300 rounded w-3/4 mb-2" />

      {/* Date */} 
      <div className="h-3 bg-gray-300 rounded w-1/2 mb-2" />

      {/* Status */}
      <div className="h-3 bg-gray-300 rounded w-1/3 mb-2" />

      {/* Details */}
      <div className="h-3 bg-gray-300 rounded w-full mb-1" />
      <div className="h-3 bg-gray-300 rounded w-5/6" />
    </div>
  );
};

export default SkeletonCard;