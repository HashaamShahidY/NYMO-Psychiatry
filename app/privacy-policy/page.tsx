import { Tbc, UtilityPage } from "@/components/core/UtilityPage";
import { SITE } from "@/lib/site/content";
import { pageMeta } from "@/lib/site/meta";

const intro = "How Nymo Health Ltd collects and uses personal information on this website.";
export const metadata = pageMeta({ path: "/privacy-policy/", title: "Privacy policy | NYMO Psychiatry", description: "How Nymo Health Ltd collects, uses and protects the personal information you give on the NYMO Psychiatry website, and your rights." });

export default function Privacy() {
  return (
    <UtilityPage path="/privacy-policy/" h1="Privacy policy" intro={intro}>
      <Tbc what="The approved privacy policy" />
      <h2>Enquiries from this website</h2>
      <p>When you send the demo or quote form we collect your name, business name, telephone number and email address, plus the page and button you used. We use them only to contact you about NYMO.</p>
      <h2>Patient information</h2>
      <p>This website does not ask for health information. {SITE.notice}</p>
    </UtilityPage>
  );
}
