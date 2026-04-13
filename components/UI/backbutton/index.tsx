"use client";

import { useRouter } from "next/navigation";
import { BsArrowLeft } from "react-icons/bs";

const BackButton = () => {
  const router = useRouter();

  return (
    <button
      onClick={() => router.back()}
      className="mb-4 px-4 py-2 rounded bg-gray-200 hover:bg-gray-300 transition"
    >
      <span className="inline-block me-2 align-baseline"> <BsArrowLeft  /> </span>Back
    </button>
  );
};

export default BackButton;