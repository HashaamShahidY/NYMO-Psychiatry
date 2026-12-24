=== NYMO Psychiatry ===

The NYMO Psychiatry website as a WordPress theme.

== Install ==

1. Appearance > Themes > Add New Theme > Upload Theme: choose nymo-psychiatry-theme.zip,
   Install Now, then Activate. Do not rename the zip or the folder inside it.
2. Settings > Permalinks: choose "Post name" and save.
3. Settings > General: set "Book a Demo enquiries go to" (empty = the administration email).
4. Settings > Reading: untick "Discourage search engines" when the site is ready to go live.

The whole site, at its usual addresses (/pricing/, /book-a-demo/ ...), now comes from this theme.
WordPress posts, pages and page builders are not shown on the front end. wp-admin is unchanged.

== Search settings (Yoast SEO) ==

Install and activate Yoast SEO, then press "Set up Yoast for this site" on the notice in wp-admin.
Every page then has an entry under Pages with its Google title, description and keyphrase filled in.
Change them in the Yoast SEO box there. The text of these entries is only a copy for Yoast to check:
changing it does not change the website. The sitemap is /sitemap_index.xml.

== Book a Demo ==

Each request is emailed and also kept under Enquiries in wp-admin. If emails do not arrive,
check the hosting's email settings or install an SMTP plugin; the enquiries are still saved.

== Sales sheet ==

Each request is also sent to the sales sheet through a webhook (Settings > General > Sales sheet
webhook). If that fails, the saved enquiry and the email say so. Keep the address private.

== Phone and email codes ==

The form checks that the phone number and email address are written correctly. It then emails a
code to prove the address is real: this is on from the start, so send yourself a test request.
Codes to phones (text, WhatsApp or phone call) need a Twilio account: Settings > NYMO verification.

== Changing the site ==

Page text, photos and layout live in the NYMO Psychiatry Next.js project. Change them there,
run `npm run build:wp`, and upload the new zip (Appearance > Themes > Add New Theme >
Upload Theme > Replace current with uploaded).
