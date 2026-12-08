# Kings Praise Church

## Configure Supabase

1. Create a Supabase project.
2. In its SQL Editor, run [`supabase/schema.sql`](./supabase/schema.sql) to create the tables and public gallery bucket. Row-level security is enabled; the API uses the service-role key and keeps prayer requests private from direct browser access.
3. Add `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` to `server/.env` (copy `server/.env.example` if needed). Keep the service-role key private and out of Git.
4. From `server`, run `npm ci` and then `npm run migrate:supabase`. This imports the existing public content and uploads the current gallery images. The migration is safe to rerun.
5. Set `ADMIN_USERNAME` and `ADMIN_PASSWORD` in `server/.env`, then run `npm run setup-admin` from `server`. The admin password is hashed before it is stored.

## Deploy on Render

1. Push this repository to GitHub.
2. In Render, choose **New +** → **Blueprint** and connect this repository.
3. Provide the Supabase project URL and service-role key when prompted for the API's environment variables. Render generates `JWT_SECRET`.
4. Wait for both services to finish deploying, then open the URL for `kings-praise-site`.

The API and frontend use Render's free plan. Database records and gallery images are stored in Supabase; the API's local filesystem is no longer used for runtime content. The free API can still take a short time to wake after inactivity.
