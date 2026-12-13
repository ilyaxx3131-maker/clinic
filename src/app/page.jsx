import Doctors from "@/components/doctors";
import Hero from "@/components/hero";
import ClinicWelcome from "@/components/clinic-welcome";
import localFont from "next/font/local";

const estedad = localFont({
  src: "../../public/fonts/estedad.ttf",
  display: "swap",
  weight: "100 900",
});

export default function Home() {
  return (
    <main id="main" className={estedad.className}>
      <Hero />
      <Doctors />
      <ClinicWelcome />
    </main>
  );
}
