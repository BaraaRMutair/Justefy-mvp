# Justefy — MVP Landing Page

Minimal Next.js 14 (App Router) + Tailwind CSS demo for the graduation
project. No database, no Redis, no real CRM — just a page, a form, and
one API route that simulates the automation pipeline.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000

## How the demo flow works

1. Visitor fills out the lead form on the page (`app/page.tsx`).
2. The form does a `fetch("/api/leads")` POST with `{ name, email, phone, company }`.
3. `app/api/leads/route.ts` handles the request and:
   - Sends a real email via **Nodemailer**. If you haven't set SMTP
     credentials in `.env.local`, it automatically uses **Ethereal**
     (a free fake SMTP inbox) — no setup required. The route logs a
     preview URL you can open to show the committee the actual email.
   - Logs a simulated **Odoo CRM sync** confirmation to the console.
4. The console will show, in order:
   ```
   [Lead Received] { name: '...', email: '...', ... }
   [Background Mail] Email sent successfully to sales@justefy.com
   [Background Mail] Preview URL: https://ethereal.email/message/xxxx
   [CRM Sync] Lead successfully pushed to Odoo CRM: ...
   ```

## Going from MVP to production later

- Swap the Ethereal fallback for real SMTP (or a transactional email
  provider) by filling in `.env.local` (see `.env.local.example`).
- Replace `syncToOdooCrm()` in `route.ts` with a real Odoo XML-RPC/REST
  call once you have Odoo credentials.
- If you outgrow synchronous processing, move `sendNotificationEmail`
  and `syncToOdooCrm` into a real queue (e.g. BullMQ + Redis) instead
  of awaiting them inline.
