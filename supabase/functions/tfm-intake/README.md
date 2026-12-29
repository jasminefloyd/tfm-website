# tfm-intake

Receives the intake form on https://www.floydmethod.com/tfm-studio and emails it to admin@floydmethod.com through Resend.

## One-time setup
1. Resend: add the domain floydmethod.com, add the DNS records Resend shows (DKIM, and SPF/MX on its send subdomain) where floydmethod.com's DNS is hosted, then create an API key.
2. Supabase (from this repo folder, logged in with `supabase login`):
   ```
   supabase secrets set RESEND_API_KEY=re_xxx INTAKE_FROM="TFM Studio <intake@floydmethod.com>" --project-ref <project-ref>
   supabase functions deploy tfm-intake --no-verify-jwt --project-ref <project-ref>
   ```
3. Point the form at it: add `data-endpoint="https://<project-ref>.supabase.co/functions/v1/tfm-intake"` to the `<form id="intakeForm">` tag in tfm-studio/index.html. Without it, the form still posts to FormSubmit.

Only https://www.floydmethod.com and https://floydmethod.com can call it. The honeypot field `_honey` and a small per-IP rate limit stop most spam.
