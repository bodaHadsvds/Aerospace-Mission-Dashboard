
  import FetchMissionDetalis from "@/components/missionDetalis"
import BackButton from "@/components/UI/backbutton"
import Container from "@/components/UI/container"
import SectionTitle from "@/components/UI/sectionTitle"
import SkeletonCard from "@/components/UI/SkeletonCard"
import { Suspense } from "react"

  const MissionDetailsPage =async ({ params }: { params: { id: string } }) => {
const awaitedParams = await params
console.log('params', awaitedParams?.id)
    return (
      <div>
        <Container className="py-6">
          <SectionTitle text="Mission Details"/>
          <BackButton/>
          <Suspense fallback={<SkeletonCard/>} >
         <FetchMissionDetalis id={awaitedParams?.id} /> 
          </Suspense>
          
        </Container>
      </div>
    )
  }

  export default MissionDetailsPage