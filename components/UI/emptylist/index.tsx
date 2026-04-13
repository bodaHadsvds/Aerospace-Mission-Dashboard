import { cn } from "@/lib/utils"

const EmptyList = ({heading="no missions found",className}:{heading?:string,className?:string}) => {
  return (
    <div className={cn("text-xl text-center w-full mt-5",className)}>{heading}</div>
  )
}

export default EmptyList