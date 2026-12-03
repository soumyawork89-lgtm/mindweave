# MindWeave v2.5 — Remember. Explore. Connect.
Bengali, English and Hindi cognitive games with three selectable difficulty levels and a research dashboard. For adults 18+. Not a clinical assessment or treatment.

## 1. Deploy/update GitHub Pages

**Updating an existing installation? Keep your existing configured `config.js`.** Replace the other project files. If the old interface remains, reload with Ctrl+Shift+R (Windows) or open the site in a fresh browser. The service worker updates automatically; repeat visits use cached versioned game scripts. Do not clear browser storage on a participant device because it may lose its anonymous account.

Startup now displays the welcome/sign-in without waiting for the authentication SDK. The connection begins only on Start or Sign in, with bounded individual network requests and retry messages. Actual loading time depends on the network.
Extract the ZIP and upload the files directly to the root of your existing repository (or a new public repository named `mindweave`). In Settings > Pages, deploy from `main`, `/(root)`. Keep `index.html` at the root. Do not upload research data, credentials, or private keys. Open `https://YOUR-USERNAME.github.io/mindweave/` for players. The separate researcher address is `https://YOUR-USERNAME.github.io/mindweave/admin.html`. A visible Admin sign-in link is now in the player header; it opens the protected researcher portal in a separate tab. A hidden URL is not security: the admin page requires a password and a server-assigned admin role.

With blank configuration the site runs in practice mode. The player can choose language, one of 12 animated emoji companions, optional nickname and age, then play. No research events are collected; the profile and practice progress are temporary. The admin page is disabled. There is no local admin password or bypass.

## 2. Enable actual research collection and password-protected admin access
1. Create a dedicated project at https://supabase.com/dashboard or use the existing MindWeave project. Back up existing records before migration. Run `supabase.sql` in SQL Editor; it works for fresh v2.2 installations and the original v2.1 schema. Existing links and uploaded events remain intact. Old players must consent again.
2. In Authentication > Users, create your confirmed email/password account with a strong unique password. The easiest setup is to edit the email placeholder in `admin-setup.sql` and run it after `supabase.sql` to assign the admin role and link existing participants. Alternatively, copy its user UUID. If you already have an admin profile, keep it and skip the following INSERT. Otherwise execute in SQL Editor:
   ```sql
   insert into public.profiles(id,role,participant_code)
   values ('YOUR-ADMIN-UUID','admin','ADMIN001');
   ```
   The SQL migration comments include a statement for linking existing participants to a newly appointed administrator, if authorised. The public app cannot assign roles. New anonymous players are automatically linked to all currently provisioned administrators. Only appoint researchers who should see these data.
3. Under Authentication settings, enable anonymous sign-ins. Players do not need an email or password. Anonymous sessions are saved in their browser to support repeat visits. Enable suitable rate limits and test on a controlled set of devices. Before broad public deployment, integrate a CAPTCHA (e.g. Turnstile, including passing the challenge token to signInAnonymously) and configure it in Supabase; this build does not implement CAPTCHA. Do not disable signup in a way that blocks anonymous sign-ins. Use a dedicated project, not one with unrelated sensitive data.
4. Edit `config.js` with your project's URL and public publishable key (or legacy anon key) and a research contact address:
   ```js
   window.MONER_CONFIG = {
     supabaseUrl: 'https://YOUR-PROJECT.supabase.co',
     supabaseKey: 'YOUR-PUBLISHABLE-KEY',
     researchContact: 'YOUR-INSTITUTIONAL-EMAIL'
   };
   ```
   Never use the secret/service_role key or your password here. If you had v2.1 config, copy its existing URL/key and ADD the contact field. Without the contact, enrollment is blocked. Commit the updated files, including onboarding.js and admin.html.
5. Test using synthetic details. Open the player page, choose a language, choose an avatar, optionally fill nickname and age, confirm adult status and consent. Complete a game. Verify pending upload count reaches zero. In a separate browser open `admin.html`, enter your own email/password and check that events appear. Test with a wrong password, with a non-admin account, and by opening the admin URL directly without credentials. Test withdrawal and check that further inserts fail. Verify a player cannot select other players' rows or update roles through the API. The SQL applies RLS to profiles, links and events and uses a restricted enrollment function. Live cloud testing must be completed in your own project; no cloud credentials are bundled.

## 3. Player identity and consent
Only avatar selection and confirmation of adult age are required. Actual age is optional (18–120); nickname is optional (up to 60 characters). No gender, address, phone, or email is asked of players. The avatar is an animated emoji, not a full custom character. Motion respects reduced-motion preferences. Every online event includes participant code, disclosed nickname/age/avatar, selected language and consent version. A nickname is not guaranteed anonymous if it identifies a person; encourage pseudonyms. The research statement is displayed in the chosen language and requires affirmative consent. Players can edit their profiles or withdraw via settings. Withdrawal stops future collection in the backend and discards remaining unsynced events; previously uploaded records remain until the authorised operator handles a deletion request. Withdrawal is only confirmed after the server accepts it. A participant may later explicitly re-consent.

Anonymous access is browser-specific. Clearing browser storage, changing device, or using private browsing can create a new participant ID; there is no account recovery or cross-device player login for anonymous users. Keep the same browser/device for longitudinal tracking. Existing v2.1 player accounts can continue if their existing browser session is still available. Old unsynced v2.1 events are retained separately under the previous user's `events:legacy-v2.1` local-storage key; they are not uploaded under new consent. Existing local-only v2.1 data is not migrated or exposed through the new admin page. Export it from a controlled prior installation if authorised before upgrading.

## 4. Games and research data
15 game generators, three languages, three player-selected levels (Easy = 1, Middle = 4, Hard = 9), and least-recently played daily missions. The chosen level applies to every mission in the session; automatic difficulty changes and automatic anchor substitution are disabled in this release. The album prompts are unscored at all levels. Narration depends on installed device voices. Some finite scenario banks repeat. No voice recording, speech recognition, photograph upload, or native XLSX export. The dashboard in English supports participant, language, game, date, difficulty band, and task-mode filters; CSV and JSON exports contain full filtered event rows, including nickname, disclosed age, avatar, and consent version. Remove identifying nicknames before sharing exports.

Events include participant/session/mission/question IDs, language, seed, numeric difficulty, difficulty_band (easy/middle/hard), stimuli/options/answers, accuracy, hint and assistance counts, response times, recall intervals, interference, and completion status. Raw accuracy excludes skipped and unscored responses. Timing includes reading and decision time. Missing end events do not mean completion. Compare equivalent difficulty, game version, language and task mode separately. Historical adaptive and anchor records remain available. Translations and measures have not been psychometrically validated. Practice, motor, reading, device and fatigue effects may influence results.

Online events queue in unencrypted browser storage until uploaded; keep the page open until pending count reaches zero. Public game assets cache for repeat visits; online enrollment and fresh online load need internet. Configuration and admin HTML are not cached by the new worker. Do not rely on local browser storage for confidential data on shared devices. The separate admin login does not persist after refresh. Export and store research data securely; do not commit exports to GitHub.

## 5. Ethics and checks
Obtain institutional ethics approval where required and prepare a study-specific information sheet covering researcher identity, contact, retention period, access, withdrawal/deletion, intended uses and consent capacity. The built-in notice is a starting point, not a substitute for a formal consent process. Seek clinical evaluation for recurrent or worsening forgetfulness; the games do not diagnose or treat memory impairment.

Run `node test-games.js` to check generated questions in all languages. Run `node --check FILE.js` for JavaScript syntax. Live Supabase policies and deployment must be verified in your project before actual participant enrollment.

## v2.4 navigation
The sticky header has Home (returns to game selection after confirmation if a session is in progress) and Admin sign-in (opens a separate tab). Choose Easy, Middle or Hard on the game selection page before starting any game or daily adventure. No new SQL migration is required for an existing v2.3 research database; new fields are inside the JSON event payload. Keep your existing configured config.js.

## v2.5: separate story worlds for each level
Choose a level on the player home screen; the 15 game titles change immediately. Easy keeps the existing introductory games. Middle and Hard each have 15 independently authored scenario templates in each language. The engine varies character names, objects, prices, exhibit locations and answer order where applicable. Some scenarios use fixed rules or narratives; they are not an unlimited supply of entirely new stories. The tiers differ in actual scenarios, rules and task demands, not merely in title or number of items. Game IDs remain stable for research filtering. A new `game_title` field and `version` (2.5.0) accompany events; exposure tracking is now separate for each level and language, starting fresh for the revised content. The old data is not deleted. Compare versions separately, because these are different tasks, not validated equivalent tests. No SQL migration is needed. Retain the existing configured `config.js` when uploading.
