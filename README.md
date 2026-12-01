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

## Delivery workflow

A dispatcher assigns the order while the rider is on duty. The app refreshes through realtime updates and a 15-second reconnect poll. Riders can call the customer, open navigation, and confirm pickup only after the store marks an order ready. At handoff, enter the customer's PIN. Cash orders require explicit confirmation of the full amount collected. An incorrect PIN stays visible and the backend records attempts. After five incorrect attempts, dispatch must resolve the delivery exception.

Use Report failed handoff if the customer cannot receive the order. Dispatch resolves the return or completion in the dashboard. Completed and cancelled deliveries appear in history with cash reconciliation status. Finish an active delivery before going off duty.

The backend schema and transport snapshots are copied from delivery-admin/contracts. Update them from the same released migration version when the backend changes. `npm run test:workflow` builds a separate test export and runs a mocked connected browser flow covering request retry, pickup, incorrect PIN, cash confirmation, and history. This fixture verifies client behavior against the transport contract. Live Supabase and physical-device acceptance are tracked separately.
