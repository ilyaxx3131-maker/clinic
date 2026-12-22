import Hero from "@/components/hero";
import Doctors from "@/components/doctors";
import ClinicWelcome from "@/components/clinic-welcome";

export default function Home() {
  return (
    <main id="main">
      <Hero />
      <Doctors />
      <ClinicWelcome />
    </main>
  );
}
