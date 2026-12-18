import { Tbc, UtilityPage } from "@/components/core/UtilityPage";
import { SITE } from "@/lib/site/content";
import { pageMeta } from "@/lib/site/meta";

const intro = "The terms that apply to using this website.";
export const metadata = pageMeta({ path: "/terms/", title: "Terms | NYMO Psychiatry", description: intro });

export default function Terms() {
  return (
    <UtilityPage path="/terms/" h1="Terms of use" intro={intro}>
      <Tbc what="The approved website terms" />
      <p>{SITE.notice}</p>
    </UtilityPage>
  );
}
