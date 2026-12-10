import { EditorialHero } from "../components/EditorialHero";
import { SiteNavigation } from "../components/SiteNavigation";
import { ProfessionalJourney } from "../components/ProfessionalJourney";
import { CertificationSection } from "../components/CertificationSection";
import { Contact, SiteFooter } from "../components/ContactAndFooter";
import { SelectedProjects } from "../components/SelectedProjects";
import { AnalyticalApproach } from "../components/AnalyticalApproach";
import { ExperienceHost } from "../components/experiences/ExperienceHost";
import { SectionTransition } from "../components/SectionTransition";
import { AboutMe } from "../components/AboutMe";
import { AnalyticalToolkit } from "../components/AnalyticalToolkit";

export default function Home() {
  return (
    <>
      <SiteNavigation />
      <main id="main-content" tabIndex={-1}>
        <ExperienceHost>
          <EditorialHero />
          <SelectedProjects />
          <SectionTransition kind="connections" />
          <AnalyticalApproach />
          <SectionTransition kind="purpose" />
        </ExperienceHost>
        <AboutMe />
        <AnalyticalToolkit />
        <ProfessionalJourney />
        <CertificationSection />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
