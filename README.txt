TREK WITH NEERAJ HIMALAYAS - WEBSITE PACKAGE

Files:
- index.html: homepage
- styles.css: responsive design
- script.js: navigation, trek filters and WhatsApp enquiry form
- sitemap.xml: sitemap
- robots.txt: crawler instructions
- privacy.html: privacy information
- terms.html: booking information
- favicon.svg: browser icon

WHATSAPP:
The website is configured for +91 97113 29375.
The enquiry form opens WhatsApp with a pre-filled message. The visitor must press Send in WhatsApp. This is not an automatic database-backed booking system and does not send an email.

DEPLOYMENT:
1. Download and extract this ZIP.
2. Back up your existing GitHub repository first.
3. Upload/replace the website files in the repository root. Keep the filenames and folder structure.
4. Commit the changes to the branch connected to Cloudflare (the existing project was shown deploying from main).
5. Wait for Cloudflare deployment to succeed.
6. Test the homepage, WhatsApp button, enquiry form, privacy.html, terms.html, sitemap.xml and robots.txt.

IMPORTANT:
- The sitemap, canonical URL and structured-data URL currently use the existing workers.dev address. If you connect a custom domain later, update those URLs in index.html and sitemap.xml and redeploy.
- Trek pages, prices, exact itineraries, business address, guide credentials, reviews and email have not been invented. Confirm and add only accurate details.
- The website uses externally hosted Unsplash photographs and Google Fonts; an internet connection is needed for those assets.
- The booking form opens WhatsApp only. It does not save enquiries to a server or send automatic email confirmations.
