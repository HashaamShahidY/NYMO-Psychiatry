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

== Book a Demo ==

Each request is emailed and also kept under Enquiries in wp-admin. If emails do not arrive,
check the hosting's email settings or install an SMTP plugin; the enquiries are still saved.

== Changing the site ==

Page text and layout live in the NYMO Psychiatry Next.js project. Change them there,
run `npm run build:wp`, and upload the new zip (Appearance > Themes > Add New Theme >
Upload Theme > Replace current with uploaded).
