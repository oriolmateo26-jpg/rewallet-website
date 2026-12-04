REWALLET — CLOUDFLARE PAGES STARTER
===================================

INCLUDED
- Standalone responsive website
- 50 original starter articles (10 per category)
- Individual comment section on every article
- Moderated comments without visitor sign-up
- Contact enquiry form
- Floating WhatsApp contact and AI chatbot interface
- Cloudflare Pages Functions API and D1 schema
- Admin comment moderation at /admin/
- Sitemap, robots.txt, canonical URLs and Article structured data

IMPORTANT
- The brand name Rewallet is already used by an existing website/business at rewallet.com. This package is an independent implementation and includes a non-affiliation notice. Do not publish under this brand or imply affiliation unless you have confirmed legal rights. Consider choosing a distinct brand.
- Canonical URLs currently use https://rewallet.pages.dev. Update them, sitemap.xml and robots.txt if your assigned Pages address differs.
- Articles are educational starter content, not legal/financial advice or real case studies.
- AI chatbot requires server-side OPENAI_API_KEY and optional AI_MODEL / AI_API_URL settings. Never put API keys in public JavaScript.
- Comments and contact form require Cloudflare D1. Without D1 they remain inactive. Comments are held pending moderation.
- Privacy and terms are starter drafts; have them reviewed for your real business and applicable law.

DEPLOYMENT
1. Unzip this package.
2. For a static preview, upload the contents of public/ to Cloudflare Pages. This will NOT deploy Functions.
3. For full functionality, use Git-connected Pages or Wrangler Pages deployment and include public/, functions/, migrations/ and wrangler.toml.
4. Create D1 database rewallet-db.
5. Apply migrations/0001_init.sql to the D1 database.
6. Bind D1 to Pages Functions using binding name DB.
7. Set ADMIN_TOKEN as a long random secret in Pages environment variables.
8. Optional AI: set OPENAI_API_KEY as a secret; optionally set AI_MODEL and AI_API_URL.
9. Test /api/comments?article=private-investigator-01, /api/contact, /api/chat and /admin/.

CONTACT DETAILS
Phone: +44 7928 388124
Email: support@cybernoxsecurity.com
Website: https://cybernoxsecurity.com/

SAFETY
The website describes authorised security testing, digital forensics, incident response, threat modelling and lawful asset/crypto tracing. No unauthorised access, credential theft or guaranteed recovery is offered.
