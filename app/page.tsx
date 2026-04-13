import LaunchesChart from "@/components/home/charts";
import MissionCards from "@/components/home/missioncards";
import Container from "@/components/UI/container";
import SectionTitle from "@/components/UI/sectionTitle";

export default function Home() {
  
  return (
    <main >
      <Container className="py-6">
        <SectionTitle text="dashboard" />
        <LaunchesChart />
      <MissionCards/>
      </Container>
     
    </main>
  );
}
