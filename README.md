# MindWeave v2.1
Remember. Explore. Connect.
A Bengali, English and Hindi narrative-based cognitive engagement prototype for older adults, with longitudinal game-event logging. This is not a medical device, cognitive screening test, or validated treatment.

## A. Publish on GitHub Pages (local-only mode)
1. Create a new repository, e.g. `mindweave`. A public repository works with GitHub Free. Never upload real participant records.
2. Extract the ZIP and upload all extracted files to the repository root (not the ZIP or parent folder). Keep `index.html` at the root.
3. In repository Settings > Pages > Build and deployment, select **Deploy from a branch**, `main`, `/(root)`, then Save.
4. Open the URL shown in Pages, typically `https://YOUR-USERNAME.github.io/mindweave/`.
5. First choose বাংলা, English or हिंदी. Then select the player button, or Admin / Researcher for the dashboard. Use Change language to return to the opening screen between sessions. Local mode has one participant code P001 and stores events in this browser only. Local admin is NOT authenticated; anyone with access to that browser can view its data. Use synthetic data for testing. Do not use it on a shared device with confidential records. Clearing browser data loses local records; export frequently.

## B. Secure cross-device mode (recommended before real collection)
GitHub Pages hosts only the frontend. Supabase provides the database and logins. You can use a new Supabase project; check current pricing and limits. The cloud setup is not automatically performed by uploading this code.
1. Create a project at https://supabase.com/dashboard. In SQL Editor, run `supabase.sql` once. It defines tables, privileges and row-level security (RLS).
2. In Authentication > Users, create two confirmed email/password accounts (one for the administrator and one for the player). Disable public signups if this is a private study. Copy each account UUID.
3. Run the following in SQL Editor, replacing the placeholders with the actual UUIDs:
   ```sql
   insert into public.profiles(id, role, participant_code) values
   ('ADMIN-UUID','admin','ADMIN001'),
   ('PLAYER-UUID','player','P001');
   insert into public.player_access(admin_id,player_id) values
   ('ADMIN-UUID','PLAYER-UUID');
   ```
4. Obtain the project URL and **publishable** (or legacy anon) key from the dashboard. In `config.js`, set:
   ```js
   window.MONER_CONFIG = {
     supabaseUrl: 'https://YOUR-PROJECT.supabase.co',
     supabaseKey: 'YOUR-PUBLISHABLE-KEY'
   };
   ```
   Never put a secret or service_role key or user password in GitHub. Publishable keys are intended for browser use with RLS.
5. Commit `config.js`. Open the Pages URL in each device and sign in with its respective credentials. The player sees only games. The admin sees only events belonging to explicitly linked players.
6. Test using non-sensitive data first: verify player login, play a full mission, ensure the pending counter returns to zero, sign in as admin on a different device, refresh and confirm the data appears. Test that an unrelated authenticated account without a link cannot read the data or make itself admin. Test that the player cannot write to another player's ID. No client-side role switching is allowed in online mode.
7. Data is queued in the player browser and transmitted when connected; keep the browser open until pending events have synced. Offline mode after an online login supports interrupted connections while the app remains open; initial cloud login and a fresh cloud-mode page load require internet. Local-mode app assets are cached after first visit. Local queued events and adaptive state are not encrypted and are device-specific. Cloud data is not automatically migrated from local mode. Use one player device for consistent difficulty progression. Sign out when finished on a shared device. If sync fails, retain the browser data and check project settings/network; don't clear storage.

## Game design
15 procedural generators vary people, objects, locations, options and scenarios. Some games use a small curated bank rather than unlimited new stories. Difficulty has 10 numeric levels, but several levels share parameters and not all game types adapt equally. Every fifth completed exposure per scored game is a level-3 anchor mission. Reminiscence has no objectively correct responses and no anchor; it logs only selected categories, not private photographs or audio. No compulsory timers. Optional narration uses an installed voice matching the selected language (availability depends on device/browser). No voice recording or recognition in this version.

## Data dictionary
CSV is UTF-8 with BOM, suitable for Excel, R, Python and SPSS. JSON preserves data types and option arrays. Both exports include filtered event rows, not only scored responses. Select no filters for the full export. There is no native XLSX export in this version.
- Identifiers: event_id, participant_id, session_id, mission_id, game_id, question_id, seed, version, language (bn/en/hi).
- Design: domain, difficulty, mode (adaptive/anchor), step_index, previous_game_exposures, planned games.
- Response: stimulus, options, expected_response, actual_response, scored, accuracy (null for skipped and subjective responses), completion_status, attempts, input_mode, assisted, hint_count.
- Time: timestamp (ISO UTC), presented_at, response_time_ms, active_response_time_ms (subtracts time hidden in other tabs), background_time_ms, recall_interval_ms (from last encoding scene completion to response, includes intervening feedback/pauses), interference_count (intervening completed steps), duration_ms.
- Event types: consent, consent_withdrawn, session_start/end, mission_start/end, scene_view, response, hint, audio_request. Closing a tab unexpectedly may leave an open mission/session without an end event. Missing end events should not be treated as completed.
- Dashboard raw accuracy excludes skipped and unscored questions. Skipped questions are recorded separately. Assistance and hints are self-reported or interaction-derived; use independent unhinted trials separately. Response latency includes reading and decision time and is not a pure reaction time measure.

## Research limitations and ethics
The 10 levels and every-fifth anchor design are engineering heuristics, not validated psychometrics; anchor variants are structurally comparable, not empirically equated. Game results cannot diagnose dementia or prove improvement. There are practice effects and device, reading, motor, fatigue and contextual confounds. Use formal ethics review before human-participant research; obtain informed consent appropriate to participant capacity, define access, retention, withdrawal and deletion procedures. The built-in consent prompt is not a substitute for a proper consent process. The admin can export data, but deletion of historical events requires an authorised database operator or clearing local records. Set up an appropriate data backup and retention policy. Do not upload names, medical records, family images, or data exports to a public repository. Consult a clinician about recurrent or worsening forgetfulness.

## Testing
Run `node test-games.js` to verify deterministic seeds, available answers, and unique choices. Browser UI and hosted Supabase policies must be independently tested on your deployment before research use.

## Multilingual update and existing deployments
- The first screen always asks for Bengali, English or Hindi. All 15 game generators, questions, distractors, hints, feedback, player navigation and consent are localised; admin analytics remain in English for consistency. Device TTS voices are required for optional read-aloud.
- To upgrade an existing GitHub Pages site, upload all v2 files to the same root, replacing existing files. Preserve your configured `config.js` if you already connected Supabase. No new SQL migration is required: events store language in their JSON payload. The old local browser storage namespace is retained, so existing logs and Bengali adaptation remain accessible on the same origin. Do not clear browser storage to update the app. Reload online; a previous cached version may need an additional refresh.
- New events include `language` (`bn`, `en`, `hi`), and question IDs include language. Admin filters can select language or unrecorded legacy events. Old events are not relabelled or overwritten. Difficulty and exposure history are maintained separately per language; total completed stories and consent remain participant-level. Same game IDs, seeds, question structure and correct answer positions support exploratory comparison; translations have not been empirically equated or clinically validated.
- Developer tests: `node test-games.js` verifies reproducibility, option uniqueness, correct-answer availability, structure and correct-answer position against Bengali for 50 seeds × 10 levels × 15 games × 3 languages.

## MindWeave rebrand (v2.1)
The brand is MindWeave in all three languages. Game rules and data schema are unchanged; new events report version 2.1.0. Existing configuration (`MONER_CONFIG`) and browser storage keys (`mj1:`) are deliberately retained. If you already deployed the site, update files in the same repository and path and keep your configured config.js. Export existing data first. There is no need to rename the repository; the visible website brand is independent of its URL. A new origin or browser may not have your existing local data, and moving the site does not migrate it. Never put exports or participant data in a public repository.
