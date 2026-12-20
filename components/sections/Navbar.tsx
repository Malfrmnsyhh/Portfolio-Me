import { DesktopNavbar } from "@/components/navigation/DesktopNavbar";
import { MobileFloatingNav } from "@/components/navigation/MobileFloatingNav";
import { MobileTopMasthead } from "@/components/navigation/MobileTopMasthead";

export function Navbar() {
  return (
    <>
      <DesktopNavbar />
      <MobileTopMasthead />
      <MobileFloatingNav />
    </>
  );
}
