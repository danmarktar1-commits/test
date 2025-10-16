# Deployment Playbook

This playbook walks through configuring the reference stack used across the app: Vercel for frontend hosting, Supabase for authentication and database, Stripe for billing, and Amazon S3 for file storage.

## 1. Vercel (Frontend Hosting)

1. **Create project** – Import this GitHub repository into Vercel. Select the `project-qa-hardening-e2e-ci-deploy-docs` branch (or `main` once merged) as the production branch.
2. **Environment variables** – Add the environment variables described in the [README](../README.md#environment-configuration). For security, use Vercel's encrypted secrets.
3. **Build command** – If you introduce a real frontend build step, configure the proper build command (e.g., `npm run build`). The current demo server is Node-based and can be deployed using Vercel's Node serverless or edge runtime as needed.
4. **Custom domains** – Add your custom domain and enable HTTPS. Verify DNS propagation before launch.
5. **Preview deployments** – Enable preview environments so every PR gets an isolated URL, mirroring the CI pipeline.

## 2. Supabase (Database & Auth)

1. **Create a Supabase project** – Note the `SUPABASE_URL` and `SUPABASE_ANON_KEY`. Generate a service role key for secure backend usage.
2. **Configure auth providers** – Enable email login plus any social providers required. Enforce password complexity and configure rate limiting for sign-up.
3. **Database schema** – Migrate your application schema using SQL migration files checked into the repository. Utilize Supabase Studio or CLI to apply migrations.
4. **Policies & RLS** – Define Row Level Security policies protecting tenant data. Ensure service role usage is limited to trusted backend processes.
5. **Backups** – Schedule automated backups and ensure the retention period aligns with your compliance obligations.

## 3. Stripe (Billing)

1. **Create products & prices** – Model the Starter, Growth, and Scale plans as recurring subscriptions in the Stripe dashboard.
2. **API keys** – Store `STRIPE_SECRET_KEY` and webhook signing secrets in your deployment environments. Never commit them to source control.
3. **Webhook endpoint** – Implement a secure webhook endpoint in the backend to respond to subscription lifecycle events (e.g., `checkout.session.completed`, `customer.subscription.updated`). Verify signatures using `STRIPE_WEBHOOK_SECRET`.
4. **Customer portal** – Optionally enable Stripe's self-serve portal so customers can manage payment methods and invoices.
5. **Testing** – Use Stripe test cards to validate trial starts, subscription upgrades, and proration behaviour before going live.

## 4. Amazon S3 (File Storage)

1. **Create bucket** – Provision an S3 bucket dedicated to user uploads. Enable default encryption (SSE-S3 or SSE-KMS) and block public access.
2. **IAM policy** – Create an IAM user with a policy scoped to only the required CRUD operations on the bucket. Use the credentials as `S3_ACCESS_KEY_ID` and `S3_SECRET_ACCESS_KEY`.
3. **Lifecycle rules** – Set lifecycle policies for archival or deletion based on your product's data retention strategy.
4. **CORS configuration** – Add CORS rules to allow the frontend origin to PUT objects when using pre-signed URLs.
5. **Monitoring** – Enable S3 server access logging and configure alerts for unusual access patterns.

## 5. Release Workflow

1. Open a pull request with your changes. Wait for GitHub Actions (lint, typecheck, unit, integration, e2e) to pass.
2. Merge to the default branch once approved.
3. Vercel will automatically create a production deployment. Verify the deployment status.
4. Run the Playwright smoke tests against the production URL to confirm the three golden flows remain operational.
5. Announce the release via your changelog or marketing channels.

By following this guide, you will have a repeatable and auditable deployment posture suitable for teams targeting rapid revenue growth without compromising on quality or security.
