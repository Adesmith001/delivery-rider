# Delivery Rider

Independent Expo SDK 58 rider app for the single-company delivery platform. Customer code lives in delivery-app. The dashboard, migrations, and API contract live in delivery-admin.

## Local setup

Run `npm ci`, copy `.env.example` to `.env`, and fill the Supabase URL and public anon key for the same project as the customer app and dashboard. Run `npm start`. A manager provisions the rider account through the dashboard. Sign in with its email and the one-time code sent to that address. In Supabase Auth email templates, include the Token variable in the Magic Link template to deliver a code. Public signup is disabled in this app.

Run `npm run lint`, `npm run typecheck`, `npm test`, and `npm run export` before publishing a chunk. The web export supports dashboard-style rider workflow checks. Background GPS and push notification acceptance require physical Android and iOS development builds.

## Independent builds

The app uses `delivery-rider` as its slug and scheme and `com.adesmith.deliveryrider` as its application identifier. Link this repository to its own Expo project with `npx eas-cli@latest init`. Configure signing credentials in that project. Set `EXPO_PUBLIC_EAS_PROJECT_ID` to its real project ID, then run `npx eas-cli@latest build --profile development --platform all`.

Use `preview` for internal acceptance and `production` for store releases. Environment variables must be set for the target build profile before building. Never put a Supabase service-role key or Bachs secret in this application.

## Verification limits

A configured staging Supabase project and a provisioned rider account are needed for connected acceptance. Physical-device location, notification, signing, and store acceptance remain pending until these accounts and devices are available.
