# Delivery Rider

Independent Expo SDK 58 rider app for the single-company delivery platform. Customer code lives in delivery-app. The dashboard, migrations, and API contract live in delivery-admin.

## Local setup

Run `npm ci`, copy `.env.example` to `.env`, and fill the Supabase URL and public anon key for the same project as the customer app and dashboard. Run `npm start`. A manager provisions the rider account through the dashboard. Sign in with its email and open the emailed link in the installed rider app. If custom SMTP or an email hook is configured with `{{ .Token }}` in the Magic Link template, the app also accepts that one-time code. Public signup is disabled in this app. Native email links require a development or production build with the `delivery-rider` scheme; Expo Go does not provide a stable callback.

Run `npm run lint`, `npm run typecheck`, `npm test`, and `npm run export` before publishing a chunk. The web export supports dashboard-style rider workflow checks. Background GPS and push notification acceptance require physical Android and iOS development builds.

## Independent builds

The app uses `delivery-rider` as its slug and scheme and `com.adesmith.deliveryrider` as its application identifier. This repository is linked to the independent @adesmith/delivery-rider Expo project (896deb93-0b6e-4c7f-8918-c53b0fc910c8). Configure signing credentials in that project, then run `npx eas-cli@latest build --profile development --platform all`.

Use `preview` for internal acceptance and `production` for store releases. Environment variables must be set for the target build profile before building. Never put a Supabase service-role key or Bachs secret in this application.

## Verification limits

A configured staging Supabase project and a provisioned rider account are needed for connected acceptance. Physical-device location, notification, signing, and store acceptance remain pending until these accounts and devices are available.

## Delivery workflow

A dispatcher assigns the order while the rider is on duty. The app refreshes through realtime updates and a 15-second reconnect poll. Riders can call the customer, open navigation, and confirm pickup only after the store marks an order ready. At handoff, enter the customer's PIN. Cash orders require explicit confirmation of the full amount collected. An incorrect PIN stays visible and the backend records attempts. After five incorrect attempts, dispatch must resolve the delivery exception.

Use Report failed handoff if the customer cannot receive the order. Dispatch resolves the return or completion in the dashboard. Completed and cancelled deliveries appear in history with cash reconciliation status. Finish an active delivery before going off duty.

The backend schema and transport snapshots are copied from delivery-admin/contracts. Update them from the same released migration version when the backend changes. `npm run test:workflow` builds a separate test export and runs a mocked connected browser flow covering request retry, pickup, incorrect PIN, cash confirmation, and history. This fixture verifies client behavior against the transport contract. Live Supabase and physical-device acceptance are tracked separately.

## Location and delivery alerts

The installed rider app requests foreground and background location when going on duty. It uses balanced accuracy and requests updates every 10 seconds where the OS supports that interval. A zero distance threshold keeps stationary on-duty riders eligible for nearby dispatch. The OS controls background delivery timing. The Location & alerts panel shows the last successful upload, stale-location feedback, permission guidance, and retry actions. Dispatch receives GPS while on duty. Customers can see the assigned rider during their active delivery according to backend tracking permissions.

Going off duty stops the background task. Sign-out stops GPS, attempts to remove this installation's push token and mark the rider off duty, and clears the local session even when the network is unavailable. Server cleanup requires connectivity. Stale rider positions are excluded from automatic dispatch. Session tokens use SecureStore on native with access after the first device unlock so a background task can authenticate when the screen is locked. Web uses browser storage. The web app explains that background GPS and delivery alerts require the installed mobile application.

Enable delivery alerts on a physical device after linking the rider app to its Expo project and configuring FCM/APNs credentials. The rider app registers an Expo push token with Supabase. Background GPS, locked-screen behavior, battery impact, denied permissions, token rotation, notification delivery, termination/restart behavior, and logout cleanup must be rehearsed on both physical Android and iOS devices before the pilot. `npm test` includes isolated native-task tests for permissions, newest-position uploads, stale GPS, restoration, and signed-out task cleanup.
