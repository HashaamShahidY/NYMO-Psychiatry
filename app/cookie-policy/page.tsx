import { Tbc, UtilityPage } from "@/components/core/UtilityPage";
import { pageMeta } from "@/lib/site/meta";

const intro = "The cookies this website uses and how to change your choice.";
export const metadata = pageMeta({ path: "/cookie-policy/", title: "Cookie policy | NYMO Psychiatry", description: "The cookies the NYMO Psychiatry website uses, why we use them, and how to accept, refuse or change your analytics choice at any time." });

export default function CookiePolicy() {
  return (
    <UtilityPage path="/cookie-policy/" h1="Cookie policy" intro={intro}>
      <h2>Essential</h2>
      <p>We store your cookie choice so we do not ask again.</p>
      <h2>Analytics</h2>
      <p>Only with your permission, we measure page visits, demo and quote requests, phone clicks and form errors to improve the site.</p>
      <p><button type="button" className="btn btn-outline" data-cookie-settings="">Change cookie settings</button></p>
      <Tbc what="The full list of cookies" />
    </UtilityPage>
  );
}
