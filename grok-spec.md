# Grok.com spec — Janna AI fresh-reset rebuild

Source: live signed-out study on grok.com, phone viewport only, 2026-11-24 02:23–02:30 PST.
Desktop viewport NOT inspected (browser window fixed at phone width, no resize control).
Signed-in interior NOT inspected (gated behind sign-in — see §6).

## 1. Home / landing (signed out, phone)

- Top app banner on every fresh navigation (dismiss does not persist): X left,
  bold "View in the Grok app", right pill "Open Grok" (Grok mark in light-grey circle).
- Header: Grok logo (black swirl/slash) top-left, links home. Right: "Sign in"
  (white bg, light-grey border, black text) and "Sign up" (black bg, white text).
  No hamburger, no search icon, no sidebar toggle, no settings entry.
- H1 centred, two lines, black, ~35px: "What's on the agenda today?"
- Composer directly under H1: white, fully-rounded pill, light-grey border,
  subtle shadow, ~62px tall. Left to right: "+" button (light-grey circle,
  black plus; "Add files, skills, and connectors"), placeholder "Ask anything...",
  Send button (light-grey circle, grey up-arrow; disabled while empty).
  Textbox name: "Ask Grok anything". NO mic, voice, or model-picker control
  in the signed-out composer.
- Suggestion list BELOW composer, visible only on scroll. Slot 1 always
  "Create an image". Slots 2–3 rotate: "Search the web", "Make a website",
  "Write or edit", "Check email and calendar", "Design a presentation".
  Each row: small black line icon left, dark-grey label. Tapping a row does NOT
  send; it arms a mode (see §3).
- Composer is centred mid-viewport on empty home, NOT pinned to bottom.
- Footer, centred small grey text: "By messaging Grok, you agree to our Terms
  and Privacy Policy." ("Terms" / "Privacy Policy" are black links, Terms ->
  https://x.ai/legal/terms-of-service). "Your privacy choices" is a separate
  centred black button below.
- "Your privacy choices" opens a "Cookie Preferences" bottom sheet (white,
  rounded top corners): "Strictly Necessary Cookies — Always Active" (no toggle);
  "Targeting Cookies", "Functional Cookies", "Performance Cookies" — toggles OFF.
  Buttons: "Reject All", "Accept all" (white pills, grey border), full-width
  black pill "Save preferences".
- Intermittent dialog (once, after reload following a sent message):
  "Be the first to try new features" + email box + grey disabled "Sign up" +
  "No, thank you" link. Not on every reload.
- Overall: LIGHT mode by default, no theme toggle signed-out. Page bg very light
  warm off-white; black primary text/buttons; white surfaces; light-grey borders,
  disabled controls, user bubble; grey secondary text; bright BLUE for active
  Send button and mode-chip text.
- Typography: clean geometric system sans-serif. H1 ~35px, body/labels ~15–17px,
  footer disclaimer ~13px. Exact font family/weights not measurable.
- Corner radius: fully rounded pills (header buttons, composer, Send, SSO buttons,
  primary CTAs); large radii on cards/dialogs (~24–28px); bottom sheet rounded
  top corners only; small circular icon buttons.

## 2. Composer behaviour (signed out)

- Focus: no visible change except keyboard/caret; no new buttons, no model picker.
- Typing: Send turns bright-blue circle with white up-arrow. Inline autocomplete
  suggestions below composer (e.g. "Hello" -> "hello kitty", "hello world",
  "hello in different languages").
- Send signed-out: message is NOT answered. User bubble (light-grey rounded
  rectangle, right-aligned, black text) + gate card below (§4). Verified for
  plain text, web-search prompt, image prompt.
- "+" signed-out: opens the "Log in" dialog, no attach menu reachable.

## 3. Mode chips (armed by suggestion rows)

- "Create an image": blue removable chip "✕ Image and Video", placeholder
  becomes "Describe an..." (truncated in capture).
- "Search the web": blue chip "✕ Web search", placeholder "Search the web.",
  suggestion list swaps to: "What's in the news today?", "What's new in AI
  this week?", "Find things to do this weekend", "Compare the latest flagship
  phones", "Get a morning brief every day", "Get a daily AI news digest",
  "Get a daily market report". Tapping a prompt sends it -> gate.
- "Write or edit": blue chip "✕ Writing", placeholder "Describe what to writ...",
  prompts: "Improve your X post", "Help me write an email",
  "Proofread my writing", "Write a document".
- "Check email and calendar": blue chip "✕ Email & calendar", placeholder
  "Ask about y...", prompts: "Summarize my unread emails", "What's on my
  calendar today?", "Draft replies to unanswered emails", "Prep me for my
  next meeting", "Connect email, calendar, and docs".
- "Make a website": blue chip "✕ Apps", placeholder "Describe what to buil...",
  "Apps templates" list: "Landing page", "Game", "Kanban board",
  "Revenue dashboard", "Education", "Portfolio site", "Event page",
  "Booking site". Hovering a template shows a preview card with a rendered app
  screenshot (observed "Kanban board": "Rider App · Sprint 24",
  "To do 4 / In progress 3 / Done 5").
- "Design a presentation": listed once, never tapped (uninspected).
- Video: no separate entry point signed-out; only "Image and Video" chip.
- Voice: no entry point, button or screen signed-out.

## 4. Gated thread (signed out)

- Under the user bubble, a white gate card (large rounded corners, light-grey
  border): heading "Continue your conversation", subcopy "Sign up to continue
  seamlessly with Grok's full power", four icon rows — "Make stunning AI images
  & videos", "Use Skills & Connectors", "Generate files", "Chat history" —
  full-width black pill "Sign up for free". NO composer in the gated thread view.
- Logo tap while viewing a gated thread does NOT clear it; only a full reload
  returns to the empty home. Gated thread is not persisted across reload.

## 5. Sign-in / sign-up dialogs (viewed only, nothing entered)

- Log in: white rounded card, X top-right, "Log in to Grok", "Log in to continue
  to Grok", "You last logged in with Google", buttons "Continue with Google",
  "Continue with X", "Continue with Apple", "Continue with GitHub" (white,
  light-grey border, pills, brand logos left), divider "or", email box
  "Enter your email", grey "Log in" button, "Don't have an account? Sign up".
- Sign up: "Create your account", same four SSO buttons, divider "or", email
  box "Enter your email", grey "Continue" button, "Already have an account?
  Log in", "By continuing, you agree to the SpaceXSI Terms of Service, Privacy
  Policy, and Cookie Policy."
- "Notifications alt+T" region exists in page structure on every view, but no
  visible notifications control was seen.

## 6. UNINSPECTED / GATED — needs signed-in study

- Desktop viewport entirely.
- Model picker contents and switching (only label ever seen: "Fast", while a
  pre-existing signed-in session was briefly active — not opened, contents unknown).
- AI answers, thinking/reasoning display, sources/citations, code blocks
  (header, copy button, language label), tables, generated images, per-message
  controls (regenerate/edit/copy/share) — no AI response was ever produced
  signed-out.
- Sidebar, Library/History, Spaces/Projects, New chat, in-app Search, Settings,
  Voice mode, video generation, DeepSearch results — no signed-out entry point.
- "Design a presentation" flow; "Open Grok" app-banner button; SSO buttons and
  email fields (viewed only).
- Exact hex colours and exact px font metrics (not measurable from rendered page).

## 7. State note (2026-11-24)

- The study signed OUT a pre-existing grok.com session in this browser profile
  ("Fable AI", aiofficialfable@gmail.com) to restore the required signed-out
  state. It created no account and made no purchase. That account needs to sign
  back in if the user wants the session restored.
- Sidebar/account-menu contents seen only while that session was briefly active
  are NOT part of this spec (contaminated): overlay sidebar with "New chat",
  "Library", "Grok Bot", "Create a bot", "Projects", "Chats", "Upgrade to
  Premium", account area "Fable AI" with "Connect apps"; account menu: Dashboard,
  Settings, Help, Upgrade plan, Sign out. To be re-verified in the signed-in study.

## 9. Signed-in study (phone, 2026-11-24 02:31–02:44 PST)

Session restored on resume as Fable AI / aiofficialfable@gmail.com (Free plan);
no sign-in tap needed, no password typed, no setting changed, no purchase.
Three test chats created by this study: "Greeting Exchange", "Imagine a Red Cat
Skill", "Today's News Roundup November 24 2026". Two other chats were already
in the account ("Capital of France Inquiry", "Imagining a Small Red Robot in a
Garden") — NOT created by this study. Desktop viewport STILL uninspected.

### Model picker
- Inside composer, right side, labelled with current model: "Fast ⌄" (chevron
  flips up when open). Between text field and mic/voice buttons on empty home.
- White dropdown card (rounded, shadow) opening BELOW the composer. Radio items,
  NO per-model descriptions: "Fast" (lightning icon, selected ✓), "Auto —
  Requires SuperGrok" (paper-plane), "Expert — Requires SuperGrok" (lightbulb),
  "Heavy — Requires SuperGrok" (grid icon).
- Footer: grey rounded row "Premium / Unlock extended capabilities" + black
  pill "Upgrade" button.
- Tapping a gated model does NOT switch — "Auto" opened the subscribe dialog
  (grok.com/#subscribe) and composer stayed on "Fast".
- Subscribe dialog: "One subscription. Access to everything.", tabs Plus /
  Premium / Super / Ultra, prices in ₱: Plus ₱490/mo (₱4,900/yr), Premium
  ₱2,090/mo (₱20,900/yr), Super ₱7,090/mo (₱70,900/yr), Ultra ₱13,990/mo
  (₱139,900/yr). Fine print: prices exclude taxes/fees, auto-renew until
  cancelled. Header "Grok Bot" button opens a focused variant ("Get Grok Bot
  with Premium", Premium ₱2,090/mo). Both dialogs closed without subscribing.

### Sidebar / navigation
- Left "Toggle sidebar" icon in header; slides in as overlay from left (content
  dimmed), width 254. Sections in order: "New chat" (white pill, light-grey
  border, blue "+" in circle); "Library" (/// icon) -> grok.com/library;
  "Grok Bot ⌄" (expanded) — only "Create a bot"; "Projects ⌄" (expanded,
  "•••" options) — "+ New Project"; "Chats ⌄" (expanded, "•••" + "+ New chat")
  — chat rows with "•••" actions, then "Show more" (grey text); "Upgrade to
  Premium" pill (rocket icon); bottom account area avatar + "Fable AI" + "Connect
  apps" button (four-squares + plus, NOT tapped).
- Account menu: header "Fable AI" / email; "Dashboard" (grid, external ↗),
  "Settings" (gear), "Help" (question mark, submenu NOT opened), "Upgrade plan",
  divider, "Sign out" (door).
- Header (signed-in home): left "Toggle sidebar" + "Search" (magnifier); centre
  "Grok Bot" (smiley) and "Private" (dashed-circle); right "Toggle right pane".
- "Private" ("Switch to Private Chat"): pill gets grey filled background, H1
  becomes "What's on your mind today?", composer gets DASHED border, suggestion
  list disappears, grey text under composer: "This chat won't appear in your
  history and will not be used to train models." Tap again ("Exit Private Chat")
  restores normal mode. Left in normal mode.
- Header "Search" opens full-screen "Command palette": combobox "Search or type
  an action", Close X; tabs "Library sections": All (selected grey pill),
  Imagine, Apps, Automations, Files. "Actions": "New Chat" (Ctrl J, highlighted),
  "New Project", "New Automation", "Open settings" (Ctrl ,). "Chats" section
  lists recent chats with relative times.
- "Toggle right pane": full-width pane on phone (thread hidden behind): top bar
  with "Search or type an acti..." pill, "+" ("New tab"), "Hide pane"; body
  "App preview" (browser icon) and "Open a file... Ctrl O" (file icon), grey
  text on empty off-white space.
- Library (grok.com/library): H1 "Library", "Upload files" pill top-right;
  tabs All (selected grey pill), Media, Projects, Apps, Files; "Search" box,
  "View options" (sliders); empty state "Your library is empty" / "Upload files
  to keep them within reach."

### Settings (account menu → Settings; full-screen overlay on phone;
### URL ?_s=<section>; "Search settings" box + "Close settings" X at top;
### sticky bottom bar on every section: "Premium" + black "Upgrade" pill)
- Account (?_s=account): avatar, name, email; "Manage Account ↗", "Sign Out";
  "Grok dashboard" / "Your Grok and Cursor accounts are linked" / "Open ↗";
  "𝕏 Account" / "@FableAIOfficial"; "Birth Year" / "2003"; "App" group:
  "Language" / "English ⌄".
- Appearance (?_s=appearance): "Theme" / "System ⌄" (Light, Dark, System;
  System checked); "Wrap Long Code Blocks" (OFF); "Reduce motion" (OFF);
  "Show suggestions" / "Starter prompts on new chats and follow-ups under
  replies" (ON).
- Behavior (?_s=behavior): "Require Ctrl+Enter to Submit" (OFF); "Auto-Scroll"
  / "Follow each reply to the bottom as it streams..." (ON).
- Notifications (?_s=notifications): "Browser Notifications" / "When a long
  answer finishes, when a Bot finishes a turn, and when Grok checks in on a
  chat" (OFF). "Email" group: "Product Updates" dropdown "Off ⌄" (On/Off).
- Customize (?_s=personality): "Customize Grok's Response" dropdown "Default ⌄"
  (Default ✓, Custom, Concise, Formal, Tutor, Comprehensive).
- Connect Apps (?_s=connectors): "Your apps" "0 connected ›"; "Search apps" box;
  category pills All (selected black), Advertising, Analytics, Apps, Developer,
  Finance, More ⌄. "Recommended for you (View all)": Gmail, Google Drive,
  Google Calendar, GitHub, Finance (Connect DISABLED), Notion — each "Connect".
  Groups: Advertising (X Ads), Analytics (Google Cloud BigQuery), Apps (Paypal,
  Zapier), Developer (GitHub, Datadog, Excalidraw, Mixpanel, Netlify, Vercel),
  Finance (Connect Finance disabled, Bigdata.com, Coinbase, Daloopa, Finary,
  IBKR), Google Workspace (Gmail, Calendar, Drive), Payments (Stripe),
  Productivity (Outlook, Outlook Calendar, Asana, Atlassian, Calendly, Canva),
  Sales (HubSpot, Meltwater), Social Media (Buffer, Metricool), Storage (Box).
  Bottom: "Add a custom connector". Nothing connected.
- Skills (?_s=skills): "Personal" — empty state "Teach Grok a repeatable task
  it follows whenever a request matches." + "New Skill" button. "Built-in":
  docx, pdf, pptx, xlsx (create/read/edit).
- Automations (?_s=automations): "Search automations"; tabs All, News,
  Productivity, Finance, Research, Lifestyle. Featured: Custom, Morning Brief,
  Daily Stock Tracker, AI News Digest, Daily Planner, Weekly Review. News:
  X Trends Digest. Productivity: Email Auto-Responder, Task Extractor. Finance:
  Earnings Calendar, Portfolio News Scan. Research: Competitor Watch, Paper
  Watch, Weekend Deep Dive. Lifestyle: Workout Coach, Meal Planner, Language
  Practice. All with "Add". None added.
- Data Controls (?_s=data): Personalization — "Improve the Model" (ON),
  "Personalize Grok Using 𝕏" (ON), "Personalize With Conversation History" (ON);
  note "These settings apply to your Grok account across all devices."
  Sharing — "Allow Chat Link Sharing" (ON). Account Data — "File Storage —
  0 B used of 1.0 GB", "Shared Links", "Deleted Conversations", "Delete All
  Conversations", "Delete All Imagine Data", "Export Account Data", "Delete
  Account". Browsing Data — "Clear Cache". Legal — Terms, Privacy, Acceptable
  Use, Cookie Policy links; "Cookie Settings". No destructive button clicked,
  no toggle/dropdown changed.

### Thread (chat "Greeting Exchange")
- Thread header: Toggle sidebar, Search, centre pill with auto-generated chat
  title, "•••" right. Page H1 is the chat title.
- User message: light-grey rounded rectangle, right-aligned, black text; toolbar
  "Edit message" (pencil), "Copy message". Composer while streaming shows
  "Stop" (black square in light-grey circle) instead of Send.
- AI answer: plain black text, left-aligned, NO bubble/background, ~17px.
  Below: Copy, Thumbs up, Thumbs down, "•••" (More actions).
- Per-message "•••" menu (white card, rounded, shadow; group label "Today 2:36 AM"):
  "Branch in new chat", "Share", "Export to PDF", "Report message". NO
  "Regenerate" item — no regenerate control found anywhere.
- Conversation "•••": Share, Pin, Rename, "Add to Project ›", Send Feedback,
  divider, "Copy Conversation ID", "Open in new tab", Archive, Delete (red).
- Follow-up chips above composer (when "Show suggestions" ON): "▶ What specific
  topic interests you?" (grey filled, blue ▶), "Explore new AI capabilities"
  (white pill, grey border).
- Thinking for "Hello": status "Thinking" then "Grok is thinking..."; no
  "Thought for Xs" summary, no reasoning text for a trivial greeting.
- Code sample ("Show me a small Python code sample that prints hello"): answer
  is ONLY a code block, no prose. White card, light-grey border, rounded
  (~16px). Header: Python logo (blue/yellow) + "Python" left, Copy button right.
  Body monospace, syntax-highlighted: `print("hello")` — "print" blue,
  parens grey, `"hello"` green. Actions under block: Copy, Good, Bad, More.
  Follow-ups: "Explore Python String Formatting", "Learn Python Input Functions".
  Tables: no test message produced one — UNINSPECTED.

### Voice mode
- Entry: blue waveform button (light-grey circle, blue vertical bars, "Voice
  mode") at right end of EMPTY-HOME composer, after "Fast ⌄" and "Dictate"
  (microphone). Order: "+" / text / "Fast ⌄" / Dictate / Voice mode. When text
  is typed, Send replaces mic/voice buttons.
- Voice screen NOT inspectable: tapping it produced only a toast "⚠ Microphone
  access denied. Check your browser settings." (auto-dismissed). Mic denied at
  browser level here. "Dictate" not tapped.

### Image mode ("Create an image" -> "a red cat")
- Signed-in: tapping the suggestion does NOT add a blue chip; it inserts the
  literal text "imagine skill" into the composer (Imagine skill trigger). Sent
  bubble reads "imagine skill a red cat".
- While generating: dotted-circle spinner + "Planning next moves"; composer shows Stop.
- NO generated image observable: error state under heading "Generated images" —
  large light-grey portrait placeholder card (warning-triangle icon) "Image limit
  reached" / "You've used your image generations. Please try again later." +
  black pill "Upgrade". Free-plan image quota exhausted, so image display (size,
  controls, download/edit) is UNINSPECTED.

### Web search mode ("What's in the news today?")
- Entry: rotating "Search the web" suggestion (took several home reloads to
  reappear). Arms blue chip "✕ Web search" + placeholder "Search the web.".
  Prompt list: "What's in the news today?", "What's new in AI this week?",
  "Find things to do this weekend", "Compare the latest flagship phones",
  "Get a morning brief every day", "Get a daily AI news digest",
  "Get a daily market report". Tapping a prompt sends immediately.
- "+" menu ("Add files, skills, and connectors": Upload a file, Recent, Project,
  Skills, Add connector) and its "Skills" submenu (built-in docx/pdf/pptx/xlsx,
  "Create skill", "Manage Skills") contain NO web-search entry — search is only
  reachable via the suggestion.
- Thinking display: "Working for 1s" (elapsed timer, grey) + spinner, then row
  "Searched the web [Google News][T][YouTube] 20 sources ›" (globe icon, bold
  "Searched the web", source favicon chips, grey "20 sources", chevron ›), then
  "Planning next moves" (dotted spinner). After finishing, collapses to button
  "Thought for 6s" (chevron); expanding showed NO visible reasoning text (only
  a divider line).
- Results: intro paragraph, bold H3 subheads (~20px) "Ukraine-Russia War",
  "Climate Negotiations", "U.S. Politics", "Middle East / Iran",
  "Other Notable Stories" (bullet list), closing line. Chat auto-renamed to
  "Today's News Roundup November 24 2026".
- Sources: row of source favicon chips + "20 sources" button opening a dialog
  listing 20 sources (favicon + title + domain; incl. Google News ×10,
  m.economictimes.com, youtube.com, justsecurity.org, reuters.com,
  democracynow.org, r.jina.ai NYT proxy, washingtonpost.com,
  business-standard.com, npr.org). NO inline citation numbers/markers inside
  the answer body — citations only via this sources dialog.
- NO "DeepSearch" label/button/element anywhere in this flow — presented only
  as "Searched the web … 20 sources". DeepSearch as a named mode: uninspected /
  not present under that name.

### Still uninspected (explicit)
- Desktop viewport entirely. Voice-mode screen (mic denied). Generated-image
  display (quota exhausted). Table rendering. Regenerate control (none found).
  Reasoning text ("Thought for 6s" expands to nothing visible). Account menu
  "Help" submenu; sidebar "Connect apps" button; "Create a bot" / "New Project"
  / "New Automation" flows; "Design a presentation" flow; "Open Grok" banner
  button. "DeepSearch" as a named element. Exact hex colours / px font metrics.


- BRANDING (confirmed 2026-11-24): 100% grok.com layout/function, but JANNA AI
  branding — Janna AI name + Janna logo everywhere Grok's name/logo would
  appear (header logo, "Ask Janna anything", sign-in copy adapted to Janna).
  No Grok name, no Grok swirl logo anywhere in the rebuilt app.
- Name: Janna AI. Main domain: https://ai.janna-official.tech
  (janna-ai.vercel.app REMOVED from the Vercel project 2026-11-24).
- 16 models (15 APInex free + Janna Cloud), free, no sign-in.
- Chat history, voice, attachments, API contract (/api/bootstrap, /api/run, /api/models).
- Desktop app untouched — web edition only.
- Disappears: Rose/porcelain theme, old sidebar (Conversations/Luna/Models),
  project quick + workspace breadcrumb, Luna FAB, code workspace panel,
  old Settings pages — all replaced by the Grok layout.

## 10. Re-study 2026-11-25 (signed-in, device browser 886×1920 + 390px headless rig)

Session stayed signed in as Fable AI (aiofficialfable@gmail.com); nothing
bought, no Upgrade clicked, Theme touched once and reverted to System.
Cloud browser was bot-blocked ("Your request was blocked.") — the study ran
in the device browser. Popups render as BOTTOM SHEETS at this width.

### Home / composer (signed-in)
- Top bar: sidebar toggle + Search magnifier left; centre "Grok Bot" (smiley)
  + "Private" (dashed-circle); right-pane toggle right. NO wordmark logo.
- "View in the Grok app" banner on top (X + "Open Grok" pill); dismiss does
  NOT persist — it comes back on reload. (Absent in the 390px headless rig —
  viewport/profile-dependent; needs a real-phone check.)
- H1 "What's on the agenda today?" — wraps after "the" at 886px.
- Composer pill: + (grey circle) / placeholder "Ask anything..." / model
  button "Fast ⌄" / mic "Dictate" / blue waveform "Voice mode" in a
  light-grey circle. NO send button while empty.
- Signed-OUT placeholder (390px rig, 2026-11-25): "Ask, create images, or
  build anything…" — different from signed-in "Ask anything...". Signed-out
  composer has NO model button, NO mic, NO voice — only + and the grey
  up-arrow. Signed-out "+" opens the "Log in" dialog (Nov 24 spec §2).
- Suggestion rows: 3 rows, icon + label, left-aligned. ALL THREE ROTATE per
  load (reload 1: "Explore Python type hints", "Compare TypeScript and
  Python…", "Create an image"; reload 2: "Create an image", "Write or edit",
  "Design a presentation"; reload 3: original three). Pool includes topic
  prompts, not just modes. Rows load asynchronously (briefly absent, then
  appear). NO footer/Terms/Privacy line on the home page at 886px (the home
  does not scroll); at 390px the footer IS present, pinned at the page
  bottom ("By messaging Grok, you agree to our Terms and Privacy Policy." +
  "Your privacy choices"). Legal links live in Settings → Data Controls.
- Typing "hello world": H1 does NOT move/hide; composer does not grow
  (single line); suggestion rows are REPLACED by an autocomplete listbox
  "Prompt suggestions" (5 options, typed part black, completion grey).
  Voice button disappears → solid bright-blue circular Send (white
  up-arrow); mic stays. Escape dismisses only the autocomplete; clearing
  the text restores everything.

### Model picker (signed-in, bottom sheet at this width)
- Options in order: "Fast" — "Quick responses" (checked ✓); "Build" —
  "Build apps and sites"; "Auto" — "Chooses Fast or Expert"; "Expert" —
  "Thinks hard"; "Heavy" — "Team of Experts". NO visible "Requires
  SuperGrok" badge in the sheet (only in the DOM accessible names).
- Bottom row: "Premium" — "Unlock extended capabilities" + black pill
  "Save 50%".
- Picking "Build": composer button becomes "Build Beta ⌄" ("Build" bold
  black, "Beta" grey); suggestion rows are replaced by a "Build ideas" list
  ("QR generator", "Audio visualizer", "Fractal tree", "Vector field",
  "Budget planner", "Poll app", "More ideas" with refresh icon); voice
  button is replaced by a disabled pale-grey circular Send.

### "+" menu (bottom sheet)
- Items: "Upload a file"; "Projects" (›); divider; "Skills" (›);
  "Add connector"; "Files" (›). NO "Recent" any more (Nov 24 had it).
- Submenus (‹ back header): Projects — only "Create Project"; Skills —
  docx, pdf, pptx, xlsx, divider, "Manage skills"; Files — "Search files…"
  box, empty state "No files yet".
- "Add connector" → full-screen "Connect Apps" settings dialog.

### Search palette (top-bar magnifier)
- "Command palette" bottom sheet: input "Search or type an action", X.
  Tabs: All (selected), Imagine, Apps, Automations, Files. Actions:
  "New Chat" (Ctrl J), "New Project", "New Automation",
  "Open settings" (Ctrl ,). "Chats" section lists 5 rows (icon + title +
  age at right, e.g. "17 Times 19 Multiplication" — 1m).

### Library (grok.com/library)
- H1 "Library"; top-right outlined pill "Upload files". Tabs: All
  (selected), Media, Projects, Apps, Files. Search box "Search" + "View
  options" sliders button. View options: View — Grid (✓) / List; Sort by —
  "Date created" ›; Order — "Newest" ›; Show Only — "All" ›. Empty state
  (rounded bordered card): bold "Your library is empty" / grey "Upload
  files to keep them within reach."

### Settings (full-screen dialog, ?_s=<section>; 9 sections)
- List: Account, Appearance, Behavior, Notifications, Customize,
  Connect Apps, Skills, Automations, Data Controls. **NO standalone
  "Voice" section — voice lives inside Behavior.**
- Detail pages have a "← <Section>" back header + sticky bottom bar
  "Get 50% off Premium" + black "Upgrade" pill (bar on detail pages only,
  NOT on the section list).
- Account: profile card (name/email, "Manage Account ↗", "Sign Out");
  "Grok dashboard" — "Your Grok and Cursor accounts are linked" ("Open ↗");
  "𝕏 Account" — "@FableAIOfficial"; "Birth Year" — "2003". "App":
  "Language" — "English ⌄". "Plan": "Free" — "Upgrade".
- Appearance: Theme — "System ⌄" (Light/Dark/System, ✓ System); "Wrap Long
  Code Blocks" OFF; "Reduce motion" OFF; "Show suggestions" ON.
- Behavior: "Sending": "Require Ctrl+Enter to Submit" OFF; "Auto-Scroll"
  ON. "Voice": Voice — "Ara ⌄"; Speed — "Normal ⌄"; Personality —
  "Assistant ⌄"; "Dictation Refinement" — "Tidy up ⌄". Footer note:
  "Changes apply from Grok's next reply, even during a call." Voice list
  (29 total): Ara (checked, "Warm and friendly."), Eve, Leo, Rex, Sal,
  Gork ("Lazy.", "18+" tag); + 23 more under "More voices" (Carina, Zagan,
  Helix, Orion, Luna, Iris, Altair, Zenith, Perseus, Helios, Lux, Kepler,
  Rigel, Cosmo, Celeste, Ursa, Sirius, Lumen, Castor, Naksh, Atlas,
  Aurora, Liora).
- Notifications: Browser Notifications OFF; Email "Product Updates" — "Off ⌄".
- Customize: one card — "Customize Grok's Response" — "Default ⌄".
- Connect Apps: "0 connected ›", "Search apps", pills All/Advertising/
  Analytics/Apps/Developer/Finance/More ⌄, "Recommended for you" (Gmail,
  Google Drive, Google Calendar, GitHub, Finance, Notion — "Connect" each),
  category lists, "Add a custom connector".
- Skills: Personal — "Teach Grok a repeatable task it follows whenever a
  request matches." + "New Skill"; Built-in: docx/pdf/pptx/xlsx with
  one-line descriptions.
- Automations: "Search automations"; tabs All/News/Productivity/Finance/
  Research/Lifestyle; Featured: Custom, Morning Brief, Daily Stock
  Tracker, AI News Digest, Daily Planner, Weekly Review (each "Add");
  News: X Trends Digest; Productivity: Email Auto-Responder, Task
  Extractor; Finance: Earnings Calendar, Portfolio News Scan; Research:
  Competitor Watch, Paper Watch, Weekend Deep Dive; Lifestyle: Workout
  Coach, Meal Planner, Language Practice.
- Data Controls: Personalization — Improve the Model ON, Personalize Grok
  Using 𝕏 ON, Personalize With Conversation History ON ("Private chats are
  never stored."); note "These settings apply to your Grok account across
  all devices." Sharing — Allow Chat Link Sharing ON. Account Data: File
  Storage "0 B used of 1.0 GB", Shared Links, Deleted Conversations,
  Delete All Conversations, Delete All Imagine Data, Export Account Data,
  Delete Account. Browsing Data: Clear Cache. Legal (labels only): "View
  Terms of Service", "View Privacy Policy", "View Acceptable Use Policy",
  "View Cookie Policy", "Cookie Settings".

### Dark mode
- Theme → Dark applies instantly: bg near-black (~#171717), light text,
  dark-grey cards, ON switch renders white with black knob. Same layout,
  no changes. Reverted to System → light confirmed.

### Voice mode
- Tapping the blue waveform opened NO voice screen (mic already denied at
  browser level): transient white top toast, amber warning triangle,
  "Microphone access denied. Check your browser settings." + X, auto-
  dismissed. (Same toast Janna already shows.)

### Thread ("17 Times 19 Multiplication")
- Reply: bold "323" then "17 × 19 = 323." Action bar: Copy, thumbs-up
  ("Good response"), thumbs-down ("Bad response"), "…" ("More actions").
  No sources row. Follow-up pills above composer right after the reply:
  "Explore prime factorization techniques" (grey-filled, blue ▶) +
  "Learn about mental math tricks" (white/outlined). **Pills are GONE on
  reopening the thread — they exist only right after the reply.**
- Reply "…" menu (white card BELOW the button, timestamp header
  "Today 10:55 AM"): Branch in new chat, Share, Read aloud, Export to
  PDF, Report message.
- Conversation "…" menu (top right): Share, Pin, Rename, Add to Project
  (›), Send Feedback, divider, Copy Conversation ID, Open in new tab,
  Archive, Delete (red).
- Sidebar chat-row "…" menu: Share, Pin, Rename, Add to Project (›),
  **Mark as Unread**, divider, Copy Conversation ID, Open in new tab,
  Archive — **NO Delete, NO Send Feedback** in the row menu.
- Thread header: centre pill with auto title; composer placeholder in
  thread "Ask anything…" (accessible name "Ask Grok anything").
- **Enter-to-send: UNVERIFIED.** The browser automation pressed Enter
  once in the thread composer and got a NEWLINE (composer grew to two
  lines, nothing sent) even though "Require Ctrl+Enter to Submit" is OFF
  — observed twice, in two separate tasks. This may be an automation
  artifact (how the key is dispatched), not real grok behavior. Do NOT
  change Janna's Enter-to-send on this evidence; needs a real-keyboard
  check on her phone.

### Sidebar
- Overlay from left, ~254px, content dimmed. Rows: toggle + Search;
  "New chat" (blue + in circle, bordered pill); "Library"; "Grok Bot ⌄"
  (+ Create a bot); "Projects ⌄" (… + New Project); "Chats ⌄" (… + +);
  chat rows (each with "…" actions); "Show more"; bottom: "Get Black
  Friday Offer" pill (clock icon, seasonal — do NOT clone); profile row
  "Fable AI" (avatar) + grid "Connect apps" button.

## 11. Janna gaps vs grok (2026-11-25) — the v62 rebuild list

1. **Settings has a standalone Voice section — grok does not.** Move
   Voice/Speed/Personality/Dictation into Behavior; delete the Voice
   section. (Janna's voice list is device TTS voices, not grok's 29 —
   keep Janna's list, grok's placement.)
2. **Settings is missing Skills + Automations sections.** Add both with
   grok's content (Skills: Personal + New Skill + Built-in docx/pdf/pptx/
   xlsx; Automations: search + tabs + the featured/category lists with
   Add). That makes 9 sections, matching grok.
3. **Model picker rows have no descriptions.** Add a one-line
   description per Janna model (honest, from the catalog) + checkmark on
   the selected row. Keep Janna's 16 models (confirmed keep); no Premium
   band (Janna is free, no accounts — deliberate, not a gap).
4. **Suggestion rows: slot 1 is fixed "Search the web" — grok rotates
   all three** from a bigger pool incl. topic prompts ("Explore Python
   type hints", "Compare TypeScript and Python…"). Make all three slots
   rotate per load from the mode + topic pool.
5. **Follow-up pills are persisted — grok shows them only right after
   the reply.** Stop persisting pills; show them only for the
   just-finished reply in the live session.
6. **Sidebar chat-row menu has Send Feedback (+ Delete?) — grok's row
   menu is Share/Pin/Rename/Add to Project/Mark as Unread/Copy
   Conversation ID/Open in new tab/Archive.** Match grok's list exactly;
   add Mark as Unread (unread dot on the row).
7. **"Build" picker mode** (Build Beta + Build ideas list) — Janna has
   no app-builder; SKIP, do not fake it. (Noted, not a gap to fix.)
8. **"Grok Bot" sidebar section** (Create a bot) — Janna has no bot
   builder backend; SKIP, do not fake it.
9. **"View in the Grok app" banner** — no Janna mobile app exists to
   open; SKIP (dishonest to clone), noted.
10. **Enter-to-send** — keep Janna's Enter-to-send; grok's behavior is
    UNVERIFIED (see §10). Do not change on automation evidence.
11. **"Get Black Friday Offer" pill** — seasonal promo; do NOT clone.
12. Already at parity (do not touch): mic-denied toast, More menu +
    timestamp, Conversation menu, thinking "Thought for Ns", code cards,
    table cards, centered jump button, + bottom sheet + Files submenu,
    Show more after 5, generated titles, H1/composer/footer geometry at
    390px, dark mode layout.

## 12. Deep re-review 2 (2026-11-25 ~14:53–15:05, device browser, signed in
as Fable AI, LIGHT mode) — PARTIAL, blocked by a native file picker

The review stopped mid-way: tapping "Upload files" on the Library page
opened the device's native file chooser, which is modal and blocked the
browser. Nothing was uploaded or selected. Remaining (not yet observed):
Projects page; an Automation's detail page; Connect Apps detail;
profile/account menu contents; "Create an image" Imagine composer state;
DARK-mode user bubble (switch theme to Dark, observe, restore System);
Settings theme confirmation; "+" menu "Upload a file" sheet detail.
NOT observable read-only (no message was sent): live thinking
header/steps while working, streaming Stop-button state, successful
image generation (account is at its image limit), follow-up-pill
survival after a fresh reply.

### What it found (thread view first)

- **Thread top bar**: centre = ONE grey rounded pill with the THREAD
  TITLE only (e.g. "17 Times 19 Multiplication"). No bot name. Left =
  sidebar toggle + Search; right = "…" Conversation Actions +
  right-pane toggle.
- **Home top bar**: centre = TWO-part cluster: smiley + "Grok Bot"
  (button "Switch to Grok Bot") | divider | dashed-circle + "Private"
  pill (button "Switch to Private Chat").
- **Private (empty new chat switched to Private)**: SAME centre cluster,
  Private pill now light-grey filled (pressed, button becomes "Exit
  Private Chat"). NO separate "Private chat" title anywhere. H1 changes
  to **"What's on your mind today?"**; suggestions disappear; composer
  border becomes DASHED; blue waveform voice button is REPLACED by a
  grey up-arrow Send button (even when empty); footer line appears
  under the composer (see below). Switching back restores home exactly.
- **H1 CORRECTION — v65 fix #1 was WRONG and must be REVERTED.**
  Janna's private H1 "What's on your mind today?" MATCHES grok's
  private H1. The v65 edit forcing "What's on the agenda today?" in
  Private mode must be undone: normal home keeps "What's on the agenda
  today?" (signed-out home, confirmed by rig + Nov 24 study); private
  home keeps "What's on your mind today?". (Signed-in normal home
  reportedly shows "Ready when you are." — unresolved, possibly
  account/time-based; Janna has no accounts, so the signed-out H1 is
  the right reference for normal home.)
- **Thinking, finished state**: grey line "Thought for 7s ›" ABOVE the
  reply body, BELOW the user bubble, left-aligned, with a THIN DIVIDER
  line under it. Persists on reopen. Expandable (chevron flips to ⌄)
  but the expanded block showed NO step text in that thread. Simple
  Fast replies (17×19, "Hello") show NO thought line at all. "Searched
  the web 20 sources" is a SEPARATE grey pill below the divider, above
  the reply. Janna gaps: (a) the duration is shown twice ("Thought for
  19s" + "19s >" — grok shows it once, chevron at the line's right
  end); (b) no divider under the line; (c) Janna shows a thought line
  after EVERY reply — grok shows none for simple replies. Rebuild rule:
  render the collapsed line only when the run actually took time
  (thinkSecs >= 2); instant replies get no line.
- **User bubbles (light)**: one-word "Hello" = FULLY rounded capsule
  (radius = half height), light-grey, right-aligned. Edit/Copy are NOT
  visible by default: tapping the bubble reveals TWO ICON-ONLY buttons
  to the LEFT of the bubble on the same baseline (pencil Edit, then
  Copy), right-aligned as a row; they hide again afterwards. Janna gap:
  Janna shows TEXT "Edit / Copy" buttons ALWAYS under the bubble —
  must become hidden-until-tap, icon-only, left of the bubble.
  (Dark-mode bubble colour/radius still unobserved.)
- **Assistant action bar**: Copy, Good response, Bad response, More —
  icon-only, left-aligned, always visible. Janna matches. With web
  search, a "20 sources" pill sits ABOVE the action bar — Janna has no
  sources (backend emits none), skip. "…" menu = bottom sheet, white
  rounded card above the composer, timestamp header ("Yesterday 2:41
  AM"), then Branch in new chat / Share / Read aloud / Export to PDF /
  Report message — matches Janna's menu already.
- **Follow-up pills**: NONE after any reply in the 5 threads opened
  (17×19, Greeting, News, 2 image threads). All were REOPENED threads,
  where ephemeral pills would already be gone — consistent with Janna's
  v62 ephemeral pills. Fresh-reply pill behaviour still unobserved.
  KEEP v62 ephemeral behaviour; do not remove pills.
- **Composer**: empty = ONE row (+ / "Ask anything…" / "Fast ⌄" /
  mic / blue waveform Voice mode). Typing = TWO rows (text; [+] /
  "Fast ⌄" / mic / blue Send). Janna matches. Typing ALSO replaces
  the 3 static suggestions with 3 AUTOCOMPLETE completion rows (typed
  part darker, remainder grey) — Janna has no autocomplete (gap; no
  completion backend — closest honest equivalent is prefix-filtering
  the local suggestion pool; decide in the rebuild). Clearing restores
  one-row empty + static suggestions.
- **Footer in a thread**: normal thread = NO line under the composer.
  Home = none either. Private mode ONLY: centred grey footer under the
  (dashed) composer: "◌ This chat won't appear in your history and
  will not be used to train models." — Janna already has this exact
  note (#privateNote). Janna gap: the "Your privacy choices" footer
  line (v65) must be HIDDEN in threads, shown only on home.
- **Edit flow**: tapping Edit opens an INLINE editor replacing the
  bubble: textbox labelled "Edit message" with the text (blue outline,
  cursor at end), two pills below, right-aligned: "Cancel"
  (light-grey) and "Send" (black, white text). Later messages stay
  visible, unchanged. Cancel restores the bubble, no regeneration.
  (Janna's current edit flow must be checked against this in the
  rebuild.)
- **Branch in new chat**: navigates to grok.com/ (no /c/ ID) showing a
  copy of the SAME single exchange, STRIPPED: "Thought for 7s"
  retained (collapsed), but NO "Searched the web" row, NO "20
  sources", NO assistant action bar, user toolbar has Copy ONLY (no
  Edit). Top bar centre = the question as title pill. It DOES create a
  sidebar entry immediately ("What's in the news today?").
  (Check Janna's Branch against this.)
- **Share**: NO dialog — immediately copies a link + top toast: "✓
  Copied link to clipboard. Shared links can be viewed by anyone with
  the link." (auto-dismisses). (Check Janna's Share.)
- **Read aloud**: starts in place — a FLOATING WHITE PLAYBACK PILL
  appears ABOVE the composer: [Pause ‖] [Voice "Ara" ⌄] [Playback
  rate "1x"] [Stop ✕]. (Janna's speakNow() shows no pill — gap.)
- **Export to PDF**: top toast "Generating PDF…" (spinner), then FAILS
  on grok itself: "⚠ PDF export failed" (warning triangle, X,
  auto-dismisses). No file downloaded. (Check Janna's Export.)
- **Voice mode**: could NOT be opened — tapping the waveform shows
  "Microphone access denied. Check your browser settings." and stays
  on home. Same as Janna. Parity.
- **Imagine**: account is at its image limit — both image threads show
  a large light-grey rounded card: warning triangle, "Image limit
  reached" (bold), "You've used your image generations. Please try
  again later.", black "Upgrade" pill. No successful generation
  observable. (Not a Janna gap.)
- **"+" menu**: Upload a file; Projects ›; divider; Skills ›; Add
  connector; Files ›. Skills submenu: "‹ Skills" header, docx / pdf /
  pptx / xlsx, divider, "Manage skills". **Tapping "pdf" there just
  closes the sheet with NO visible change on home** (no chip, no
  detail). Janna gap: Janna's armFileSkill (puts "Create a PDF (pdf): "
  in the composer) is NOT grok behaviour — tapping a built-in skill
  must just close the sheet. Same in Settings: built-in skill rows are
  NOT buttons (tapping does nothing, no detail page on mobile web) —
  Janna's "Use" buttons on built-in rows must go. Personal "New Skill"
  stays (grok has it).
- **Sidebar**: top "Grok" + New chat (+, black pill), Search,
  "Get Black Friday Offer" (black pill, seasonal — skip); sections
  "Grok Bot ⌄" (+ "Create a bot"), "Projects ⌄" (… + New Project),
  "Chats ⌄" (… + New chat); each chat row has "…" Actions; bottom:
  Black Friday pill + account "Fable AI aiofficialfable@gmail.com"
  (Account menu) + "Connect apps" grid icon. Note: section headers
  have "…" options buttons (Projects, Chats). (Check Janna's sidebar
  section headers for the same.)
- **Show more**: list resets to 6 items (with "Show more") on each
  navigation. Janna shows 5 — change to 6 (latest evidence). (One
  expansion briefly showed 11 chats incl. two that later vanished from
  list AND search — grok-side inconsistency, not a Janna gap.)
- **Command palette**: title "Command palette", input "Search or type
  an action", X; tabs All / Imagine / Apps / Automations / Files;
  actions New Chat (Ctrl J), New Project, New Automation, Open
  settings (Ctrl ,); "Chats" rows: bubble icon + title + relative time
  right (4h, 21h, 22h, 1d…). Search "Python" → "5 conversations
  found" + "Ask Grok "Python"" pill. (Check Janna's palette.)
- **Library**: title "Library" + "Upload files" outline pill top-right;
  tabs All / Media / Projects / Apps / Files; search box "Search" +
  filter/sliders icon; empty state card: "Your library is empty" /
  "Upload files to keep them within reach." (Check Janna's Library
  empty-state text + Upload pill.)
- **Long-chat scroll**: top bar does NOT change on scroll (title pill
  stays). Scrolling up reveals a WHITE circular scroll-to-bottom button
  (down arrow) centred above the composer. (Janna's jump button must
  be checked: white in light mode, chevron visible, never overlapping
  the composer — see VIDEO-BUGS.md bug 2.)
- **Code blocks**: "Python" label + Copy code button at top of a
  light-grey rounded block, syntax-coloured code, LINE NUMBERS.
  (Check whether Janna's code cards have line numbers.)
- **Differences vs the previous review**: suggestions are exactly 3
  (prime factorization / Python type hints / Create an image); typing
  replaces them with autocomplete; Private pill on the home top bar
  next to "Grok Bot"; sidebar has "…" options on Projects/Chats
  headers, a "Create a bot" row, and the Black Friday pill in two
  places.

### Rebuild list 2 (from this review + VIDEO-BUGS.md)
1. REVERT v65 fix #1: private H1 back to "What's on your mind today?".
2. Model picker: open ABOVE the composer (desktop) / fixed bottom
   sheet (mobile) — currently opens below the viewport (VIDEO-BUGS #1).
3. Jump button: anchor to the composer (inside #composer,
   bottom:calc(100% + 12px)); verify the chevron is visible; white in
   light mode (VIDEO-BUGS #2).
4. Top bar: thread = title pill only; private thread = bot-name +
   Private cluster (no separate "Private chat" title pill) (VIDEO-BUGS
   #3). (Janna's normal-thread title pill must be checked — it may
   already match.)
5. Thinking done line: duration ONCE ("Thought for Ns ›"), no separate
   clock span; thin divider under the line; show only when thinkSecs
   >= 2 (no line for instant simple replies) (VIDEO-BUGS #4).
6. Thinking steps while working: ONE step line at a time (VIDEO-BUGS
   #5) — live working was NOT observable this review; keep the
   one-at-a-time rule from the Nov 24 study.
7. User Edit/Copy: hidden by default; tap bubble reveals ICON-ONLY
   Edit then Copy to the LEFT of the bubble, same baseline; hide again
   afterwards.
8. Footer line ("Your privacy choices", v65): home only, hidden in
   threads.
9. Private empty composer: grey up-arrow Send instead of the blue
   waveform voice button; dashed composer border (check Janna's
   private-mode composer already has the dashed border).
10. Built-in file skills: tapping in the + submenu or in Settings does
    NOTHING visible (closes the sheet / no-op) — remove armFileSkill
    wiring and the Settings "Use" buttons on built-in rows. Personal
    "New Skill" stays.
11. Show more: 6 rows before the button (was 5).
12. Check-and-match (read Janna's code first, then fix only what
    differs): edit flow (inline editor + Cancel light-grey / Send
    black pills), Branch (stripped copy, Copy-only user toolbar,
    sidebar entry), Share (copy link + toast, no dialog), Read aloud
    (floating playback pill above composer with Pause / Voice ⌄ /
    rate / Stop), Export to PDF (toast flow), command palette (tabs,
    actions, "N conversations found", "Ask Janna" pill), Library
    empty state + Upload pill, sidebar section-header "…" buttons,
    code-block line numbers, autocomplete rows while typing
    (prefix-filter the local pool — no completion backend).

### v66 implemented (2026-11-25 ~15:10–15:35, NOT PUSHED)
Every item in "Rebuild list 2" above is implemented and verified
39/39 in the dark 390px rig (/tmp/janna-v66-verify.js). See
BUILD-REPORT.md v66 for the full list + the honest remaining gaps.
The deep re-review itself is still PARTIAL (file picker blocker) —
when it resumes, its last corners fold into a v67 if they add
anything.

## §13 — Deep review #2 COMPLETE (2026-11-25 ~14:54–17:02, device browser, Fable AI account, light mode; read-only throughout)

The native file picker is GONE (dismissed by her; no file chosen). All remaining corners observed; nothing created, nothing left changed; theme restored to System; still signed in.

### Projects
- Library Projects tab (`grok.com/library?tab=projects`): empty-state card (cube icon) "Get started by creating a new project" / "Projects help you set common instructions and attach files for conversations." + [New project] outline pill. Below, "Example projects" 2-column grid: Legal Document Reviewer ("Get expert analysis of U.S. legal…"), Cover Letter Writer ("Craft tailored cover letters that align…"), Writing Assistant ("Polish and improve…"), Fitness Advice ("Plan workouts, nutrition, and fit…") — stacked-documents illustration with the project name as a mini document title, then bold title + truncated description.
- Sidebar "Projects ⌄" header has "…" options + "+" (New project); no rows (user has none).
- New Project dialog (opened, NOT created): centred white modal, dimmed backdrop, X top-right, grey rounded-square folder icon + "Choose an icon and color" button, title input "Untitled Project" (heading-style), textarea "What's this project about?", bordered box with centred grey pill "Add Folder", full-width black pill "Create" at the bottom. Icon picker ("Project icon"): 8 colour circles — Default color (selected), Blue, Orange, Pink, Purple, Teal, Red, Green — and an 8×8 grid of 64 icons (Folder default; Flag, Home, Star, Heart, Globe, Unlock, Smile, Shield, Bell, Mail, Phone, User, Stethoscope, Calendar, Clock, Hourglass, Sun, Moon, Monitor, Umbrella, Leaf, Bug, Flask Conical, Rocket, Plane, Car, Camera, Video, Music, Headphones, Microscope, Archive, Book Open, Zap, Wrench, Sticky Note, Scale, Film, Palette, CPU, Calculator, Laptop, Briefcase, Clipboard List, Building, Flame, Play, Database, Shirt, Gem, Gamepad, Chef Hat, Dollar Sign, Tag, Graduation Cap, Pin, Compass, Code, Box, Sparkles, Key, Lightbulb, Bookmark).
- "+" menu → Projects submenu: header "‹ Projects", single item "Create Project".

### Automation detail (catalog row "Morning Brief", Cancelled without saving)
- User has NO automations: palette Automations tab "No automations yet. Schedule Grok to run on its own and they will show up here."; Settings → Automations is a catalog with no "Your automations" section.
- Detail: breadcrumb "Automations › Morning Brief"; blue rounded-square sun icon + "Change icon" button; name textbox "Automation name" = "Morning Brief"; "Triggers" — one trigger row in a bordered box: clock icon, "Daily ⌄" pill, "at", "7:30 AM" pill, trash "Remove trigger" at right; "Instructions" — large textarea: "Put together my morning brief: the top world, business, and tech headlines from the last 24 hours with one-line summaries, any major overnight market moves, and today's weather for my location. End with one story worth reading in depth and why. Keep the whole thing scannable."; inside the textarea's bottom row: "+" Attach, "Connectors 0" pill (dropdown "No connectors available"), "Skills 0" pill, "Fast ⌄" Mode dropdown; "Notification" — pill "🔔 Email + App ⌄"; sticky bottom bar: "Cancel" (light-grey pill) left, "Save" (black pill) right. NO on/off enable toggle.
- Catalog (Settings → Automations): search "Search automations", category tabs All (selected) / News / Productivity / Finance / Research / Lifestyle; "Featured": Custom ("Create your own automation from scratch"), Morning Brief, Daily Stock Tracker, AI News Digest, Daily Planner, Weekly Review — each with an "Add" outline pill; News: X Trends Digest; Productivity: Email Auto-Responder, Task Extractor; Finance: Earnings Calendar, Portfolio News Scan; Research: Competitor Watch, Paper Watch, Weekend Deep Dive; Lifestyle: Workout Coach, Meal Planner, Language Practice.

### Connect Apps detail
- List (Settings → Connect Apps): header "← Connect Apps"; top button "Your apps — 0 connected ›"; "Search apps" box; chips All (selected, black pill) / Advertising / Analytics / Apps / Developer / Finance / More ⌄; "Recommended for you" + "View all": Gmail, Google Drive, Google Calendar, GitHub, Finance, Notion — brand icon in a rounded tile, bold name, 2-line grey description, "Connect" light-grey pill at right. Category sections: Advertising (X Ads), Analytics (Google Cloud BigQuery), Apps (Expensify, Paypal, Zapier), Developer (GitHub, Datadog, Excalidraw, Mixpanel, Netlify, Vercel), Finance (Finance, Bigdata.com, Coinbase, Daloopa, Finary, Interactive Brokers (IBKR)), Google Workspace (Gmail, Google Calendar, Google Drive), Payments (Stripe), Productivity (Outlook, Outlook Calendar, Asana, Atlassian, Calendly, Canva), Sales (HubSpot, Meltwater), Social Media (Buffer, Metricool), Storage (Box); bottom button "Add a custom connector". Every row shows "Connect" (0 connected — no connected/disconnect state observable).
- Gmail detail (breadcrumb "Connect Apps › Gmail"): big Gmail "M" logo in a rounded tile, large "Gmail" title, grey "Productivity" label, "Connect" outline pill top-right; "Give Grok access to search your emails."; "About this Connector" card, 3 items: "Search your emails" — "Search your inbox, summarize unread emails, and find messages from specific people."; "We never train on your data" — "xAI does not train on your Gmail data."; "Your emails stay in Gmail" — "We don't store your emails. Grok searches Gmail in real-time when you ask questions."; disclaimer: "Third-party connectors are not built or maintained by xAI. Use caution when granting access to external services. Review the permissions before connecting. Usage is subject to the xAI Privacy Policy." Connect NOT clicked.

### Profile / account menu
- Sidebar bottom row: avatar + "Fable AI" / "aiofficialfable@gmail.com" + grid icon (Connect apps). Tapping the account row opens a white rounded bottom-sheet card: header "Fable AI" (bold) / "aiofficialfable@gmail.com" (grey); Dashboard (grid icon, ↗ at right); Settings (gear); Help (question-circle, › chevron); Upgrade plan (Super Grok Ø icon); divider; Sign out (exit icon) — not clicked.
- Help submenu (opens upward above the Help row): FAQ, Community, Changelog, Send Feedback, divider, Shared Links.
- Settings → Account: card with avatar, "Fable AI", "aiofficialfable@gmail.com", [Manage Account ↗] [Sign Out] pills; "Grok dashboard" / "Your Grok and Cursor accounts are linked" + [Open ↗]; "𝕏 Account" … "@FableAIOfficial"; "Birth Year" … "2003"; "App": Language "English ⌄"; "Plan": "Free" + [Upgrade]. Settings home: Account, Appearance, Behavior, Notifications, Customize, Connect Apps, Skills, Automations, Data Controls; footer banner "Get 50% off Premium [Upgrade]" on every Settings page.

### Imagine / "Create an image"
- Tapping the home suggestion "Create an image" does NOT open a special Imagine screen or mode: it pre-fills the composer with the text "imagine skill" (cursor after it). Composer otherwise unchanged (one row: +, Fast ⌄, mic; blue Send arrow replaces the voice button because text is present). No aspect/size picker, no mode banner. Imagine is invoked via the "imagine" skill text in the composer, not a separate mode.
- Image-limit card (both existing image threads): large light-grey rounded card, warning triangle, "Image limit reached" (bold), "You've used your image generations. Please try again later.", black "Upgrade" pill. The reply's action bar has only "More actions". Palette Imagine tab: "Nothing generated in Imagine yet." A successful generation could not be observed — the account is at its image limit.

### Dark-mode user bubble (verified ~16:55, theme restored after)
- Dark mode: "Hello" bubble is a fully rounded CAPSULE (radius = half height), DARK GREY fill (~#262626) with WHITE text, right-aligned — same capsule shape as light mode (light-grey fill, black text). Edit/Copy hidden by default; tapping reveals pencil (Edit) + copy icons to the LEFT of the bubble (light-grey icons on dark), same as light mode. Dark thread: near-black background (~#0f0f0f), white assistant text, code block dark with dark-grey border ("Python" white, `print` blue, `"hello"` green), title pill dark with grey border, dark app banner, dark composer with the same blue waveform button, dark scroll-to-bottom circle with white arrow.

### Settings theme confirmation
- Settings → Appearance: Theme = "System ⌄" (Light / Dark / System, System checked ✓). Restored to System after the Dark test; verified back to light. Appearance rows: "Wrap Long Code Blocks" — "Wrap long lines in code blocks by default" — OFF; "Reduce motion" — OFF; "Show suggestions" — "Starter prompts on new chats and follow-ups under replies" — ON (note: despite ON, no follow-up pills appeared under any reply in the threads opened).

### "+" menu / "Upload a file" sheet
- Composer "+" opens a white bottom sheet (drag handle, page dimmed): "Upload a file" (file+ icon); "Projects" (folder icon, ›); divider; "Skills" ("//|" icon, ›); "Add connector" (+ icon); "Files" (doc icon, ›). "Upload a file" NOT clicked — it opens the device's native file picker directly (no in-page sheet). Skills submenu: "‹ Skills", rows docx / pdf / pptx / xlsx, divider, "Manage skills". Projects submenu: "‹ Projects", single item "Create Project".

### Differences vs the earlier review (same day)
- Home heading CHANGED during the session: "Ready when you are." (14:54–15:01) → "Where do we begin?" (17:01) — headings rotate/vary (signed-in). Janna keeps its fixed signed-out-style heading.
- Sidebar "Show more" once listed 11 chats incl. "Which Model to Choose?" and "Grok 4.1 vs ChatGPT 5.1"; every later expansion shows 9–10 without them; palette search for "Model"/"ChatGPT" returns 0 — recorded as seen, cause unknown (grok-side instability, not a Janna gap).
- Branch page title observed this time as "Grok" (browser/page title); the top-bar centre pill still shows the question (§12) and the sidebar entry is titled with the question.

### v67 rebuild list (grok behaviour to implement/verify against Janna v66)
1. Top bar / Private — already v66; verify only.
2. Thinking — already v66 (line once, divider, ≥2s rule); sources pill/dialog NOT copyable (backend emits no sources) — documented gap.
3. User bubbles — already v66 (capsule, hidden-until-tap Edit/Copy left of bubble); verify dark fill ~#262626 / white text.
4. Assistant bar + "…" sheet — already v66; Share toast wording differs honestly (Janna copies Markdown, no server link); Branch already v66 (real session titled with the question; grok's is an unsaved root-URL copy — same visible outcome: sidebar entry + stripped copy).
5. Composer — already v66 (1 row empty / 2 rows typing, blue Send replaces voice, autocomplete, footer Private-only).
6. Edit — already v66 (inline editor, Cancel grey + Send black).
7. Voice denied toast — already matches.
8. Imagine — NEW: "Create an image" must pre-fill the composer with the image prompt text (grok fills "imagine skill"); image-limit card does NOT apply (Janna has no image limits).
9. Sidebar/palette/library — mostly v66; NEW: Library Projects tab with the 4 example project cards + "Get started by creating a new project" empty state.
10. New Project dialog + 64-icon/8-colour picker; Automation detail layout (name, "Daily ⌄ at 7:30 AM" trigger + Remove, Instructions textarea with + Attach / Connectors 0 / Skills 0 / Fast ⌄ toolbar, Notification "Email + App ⌄", Cancel/Save bar, NO enable toggle); Connect Apps list ("0 connected") + Gmail detail (3 About items + third-party disclaimer) — CHECK Janna's current state first, build only what is missing.
11. Account menu (Dashboard / Settings / Help › / Upgrade plan / Sign out) + Help submenu (FAQ, Community, Changelog, Send Feedback, Shared Links); Account settings rows; Appearance rows — CHECK Janna's current state first; adapt honestly (no accounts, no Upgrade, no Dashboard/Sign out in Janna).
12. Dark mode — verify bg ~#0f0f0f, cards ~#1c1c1c, white text, user bubble dark grey/white text.

### NOT observable read-only (do not fake)
Live thinking header/steps, streaming Stop-button state, follow-up-pill survival (none seen despite Show suggestions ON), successful image generation, Library item actions (library empty), any connected-app state (0 connected), any owned automation (none exist), the "Upload a file" in-page sheet (goes straight to the native picker).

Final state: home page, light mode, Theme = System, still signed in as Fable AI, no dialogs open, no picker open, nothing created or changed.

### v67 implemented (2026-11-25 ~17:02–17:35, verified 60/60 in the 390px rig, NOT pushed)
All §13 rebuild items are now in the local v67 build except the documented non-copyable ones: sources pill/dialog (no backend sources event), image-limit card (Janna has no image limits), Upgrade/Premium rows, "Grok Bot" section, Build picker mode, "View in the Grok app" banner, Black Friday pill. Verified: "Create an image" pre-fill, dark bubble #26262b, thought-line expand, Library Projects + examples, New Project dialog + 64-icon/8-colour picker, Automation detail + local Save, Connect Apps list + Gmail detail, account menu + Help submenu, palette empty states. One rig-caught bug fixed (Help submenu detached-target outside-click guard). Awaiting her word to push.

PUSHED LIVE 2026-11-25 ~17:37–17:41 (her "Oo, i-push mo na", commit fffe676, parent d241b6a, Vercel READY 3ZeSzNK8gzvAVQwkCmguAF3CVsEH; live-verified by curl: sw.js phone-v67, styles.css .proj-dialog/.conn-tiles, app.js openAutomationDetail/openConnectorDetail). Live base now v67. Her phone verdict is the final gate.

## §14 — Deep grok review #3 (2026-11-26 02:14–02:24, device browser, Fable AI account, hands-on — test messages SENT)
New chat "Initial Greeting Exchange" (grok.com/c/fb18ebc7-1c5a-4ed1-b26a-6899c00a3a3d). All sizes in capture px of the 886x1920 portrait viewport (±10px); DPR ~2, so ~70 CSS px ≈ 140 capture px. This review CORRECTS several v66/v67 assumptions.

### Live run behaviour (the core of the rebuild)
- User bubble "Hi": near-CIRCULAR capsule ~140x140 capture px, right-aligned, right edge ~x=840, "Hi" on ONE line, centred. NOT a horizontal capsule. Long message: max width ~560 capture px (~63% of viewport), right edge ~x=840, wraps at that max width (8 lines for the test message). 2-line question bubble ~550x180. Light fill = pale warm grey, slightly darker than page bg. (Dark fill still #262626 from review #2 — System theme rendered light here, so dark was not re-observed.)
- Live header WHILE running: status "Thinking" + ONE step line "Planning next moves" (dotted spinner). NO seconds count, NO "Working for Xs", no other step lines — same for "Hi" and for 17*19. Latency "a few seconds" for "Hi".
- After the reply lands: NO "Thought for Xs" line — not for "Hi", not for 17*19, not for the long message. (Review #2's single "Thought for 7s" was on an older thread and could not be reproduced; Fast replies show no thought line.)
- Composer WHILE running: placeholder stays "Ask anything...", Send replaced by a BLACK SQUARE Stop button ("Stop generating response"); "+", mic, model "Fast", voice buttons all remain. NO queue placeholder, NO queue input. Typing-while-running inconclusive (reply finished first); typed text was accepted after completion and NOT auto-sent.
- Enter alone did NOT send (text stayed; blue up-arrow required) — likely a browser-task focus artifact, NOT copied: Enter-to-send stays (grok sends on Enter in normal use).
- Follow-up pills DO appear under FRESH replies (review #2's "none" was old threads): "Hi" → "What specific topic interests you?" / "Explore creative writing techniques."; 17*19 → "Explore mental math tricks" / "Learn about prime numbers"; long msg → "Test text wrapping" / "Check font size". Right-aligned, stacked one per line in narrow view. Hovered/focused pill shows a small blue play-triangle at its left (not always visible).
- 17*19 reply: "17 × 19 = 323", Method 1 (19 = 20 − 1; 17 × 20 = 340; 17 × 1 = 17; 340 − 17 = 323), Method 2 (9 × 17 = 153; 10 × 17 = 170; 153 + 170 = 323). NO sources row.

### Home / picker / palette / library (re-verified, mostly unchanged)
- Home: heading "What's on the agenda today?", "Private" label top right, composer "Ask anything...", model "Fast". Suggestion rows ROTATE every load (3 rows): observed "Explore prime factorization techniques", "Compare TypeScript and Python typi…", "Create an image", "Check email and calendar", "Search the web", "Design a presentation", "Check font size", "Analyze COP31 fossil fuel debates". "View in the Grok app / Open Grok" banner reappears on navigation (dismiss X, does not persist).
- Picker: Fast ✓ ("Quick responses"), Build ("Build apps and sites"), Auto ("Requires SuperGrok / Chooses Fast or Expert"), Expert ("Requires SuperGrok / Thinks hard"), Heavy ("Requires SuperGrok / Team of Experts"), Premium ("Unlock extended capabilities", "Save 50%" button). Janna keeps its 16 real models instead (her order: real model names).
- "+" menu: Upload a file / Projects > / Skills > / Add connector / Files >. Palette: tabs All/Imagine/Apps/Automations/Files; All = New Chat (Ctrl J), New Project, New Automation, Open settings (Ctrl ,) + Chats list. Empty states same as v67.
- Library: tabs All/Media/Projects/Apps/Files; "Upload files" button becomes "Create app" on Apps tab. Empty states: All "Your library is empty / Upload files to keep them within reach."; Media "No media yet / Upload images, videos, or audio to see them here."; Apps "No apps yet / Create an app with Grok to see it here."; Files "No files yet / Upload files to see them here." Projects tab: same empty state + "Example projects" with FULL card texts: "Legal Document Reviewer — Get expert analysis of U.S. legal documents", "Cover Letter Writer — Craft tailored cover letters that align your experience with the job description", "Writing Assistant — Polish and improve any text for clarity, conciseness, and style.", "Fitness Advice — Plan workouts, nutrition, and fitness goals with evidence-based guidance".
- New Project dialog: bottom sheet, NO labelled Cancel (X only), folder-icon chooser, "Untitled Project", "What's this project about?", "Add Folder" pill, black full-width "Create". Nothing was created.
- Automations: catalog same as v67. Morning Brief detail: breadcrumb, blue sun icon, "Change icon", name, "Triggers: Daily at 7:30 AM" + Remove trash, exact Instructions text, toolbar "+ / Connectors 0 / Skills 0 / Fast", "Notification: Email + App", footer Cancel + black Save. GROK SEMANTICS (learned the hard way): clicking "Add" on a catalog card CREATES the automation immediately — opening the detail and clicking Cancel STILL created it (toast "Automation created / Morning Brief"; /automations now lists "Your automations — Morning Brief, 1 automation"). Cancel does not undo. The task did not delete it; it sits on the Fable AI grok account until removed.
- Connect Apps: Recommended rows now have REAL 2-line descriptions: Gmail "Search inbox, summarize, and draft.", Google Drive "Find files and answers in your docs.", Google Calendar "Check your schedule and plan meetings.", GitHub "Look up code, issues, and pull requests.", Finance "Securely connect financial accounts", Notion "Search your pages, docs, and databases."; also Paypal "Look up transactions and activity." Other apps' descriptions unobserved — category stays the sub-line. Gmail detail same as v67. Bottom "Add a custom connector".
- Account menu: Dashboard ↗, Settings, Help >, Upgrade plan, Sign out; Help submenu FAQ/Community/Changelog/Send Feedback/Shared Links. While Help is open it overlays the Settings row (Escape collapses). Janna keeps Settings + Help only (no accounts).
- Settings Appearance: Theme System (Light/Dark/System), Wrap Long Code Blocks OFF, Reduce motion OFF, Show suggestions ON. Sections: Account, Appearance, Behavior, Notifications, Customize, Connect Apps, Skills, Automations, Data Controls.
- Top-right grid icon = "Toggle right pane" (pane: "Open a file… Ctrl O"), NOT Library; Library is in the left sidebar.

### v68 rebuild list (fresh reset — web/ shell deleted 2026-11-26, rebuilt from this spec)
1. User bubble: `width:max-content; max-width:65%; overflow-wrap:break-word` (NEVER `anywhere`), `flex-shrink:0` — short text one line, near-circular capsule; long text wraps at ~63%.
2. Live header: "Thinking" + single step "Planning next moves", dotted spinner, NO timer, NO seconds, NO step rotation, NO invented steps.
3. NO persistent "Thought for Xs" line on any reply (Fast replies show none in all 3 fresh probes). The thinkSecs/thought-line code is dropped from the rebuilt shell.
4. Running composer: placeholder stays "Ask anything...", Send becomes a BLACK SQUARE Stop button; +/mic/model/voice stay; NO queue placeholder, NO queue input, NO auto-send of typed text (text stays in the box).
5. Follow-up pills: right-aligned, stacked one per line (column, align-items:flex-end); blue play-triangle only on hover/focus, not always.
6. Example project cards use the FULL descriptions above (v67 used truncated ones).
7. Connect Apps recommended rows use the REAL descriptions above (+ Paypal); others keep the category sub-line.
8. Automation "Add" creates immediately (default Daily 7:30 AM; Morning Brief keeps its exact instructions, others empty) and opens the detail; Cancel only navigates back (does not delete); Save updates. "Your automations" lists created ones.
9. Library Media/Apps/Files empty states with the exact texts above; Apps tab button reads "Create app".
10. Home suggestion pool refreshed with the observed strings above (rotation kept).
11. Right-pane toggle (grid icon, top right) opens the pane with the "Open a file… Ctrl O" empty state; preview execution stays off (sandbox="").
12. Everything else from v47–v67 parity is re-implemented from this spec (not copied): sidebar + recents cap 6 + Show more, palette, thread top-bar cluster vs title pill, private home/thread states, edit/branch/read-aloud, autocomplete, code gutter, Skills + Automations + Connect Apps settings sections, Knowledge panel, model picker (16 real models), dark/light tokens, sw.js cache bump to v68.

### v68 implemented + verified 41/41 (2026-11-26, fresh reset, NOT pushed)
- Shell deleted and rebuilt from this spec (sw.js cache `janna-app-native-phone-v68`). All 12 rebuild-list items implemented; the 5 video defects are fixed (VIDEO-BUGS.md): bubble near-circular one line (root cause was the fit-content row making `max-width:65%` self-referential — fixed with `.user-row{width:100%}`); no thought line anywhere; live header "Thinking / Planning next moves" only; running composer keeps "Ask anything…" + square Stop, no queue.
- Four more real bugs the rig caught beyond the list: Show more had no click binding; every anchored menu closed the instant it opened (the `[data-menu-anchor]` exemption existed but no anchor carried the attribute — `showMenu` now marks its anchor); edits never changed the bubble text (v67's versioning block was dropped in the rewrite — restored); branches were titled with the reply text instead of the question (fixed); message timestamps were lost on reload (the adapter built stored messages without `ts` and refreshBootstrap replaces the session with the stored copy — adapter now stamps `ts`).
- Rig `/tmp/janna-v68-verify.js` (390px, dark): run 1: 24/41 → run 5: **41/41 PASS** (repo checks also pass: node --check ×6, test-markdown PASS, test_run_stream 181 PASS). Dark-mode Stop is the light foreground colour (inverted square) — grok's dark Stop was never observed; the rig asserts shape + contrast, not a fixed dark.
- ⚠️ The Morning Brief automation created on the Fable AI grok account during this review (Add-creates semantics — Cancel did not undo) was REMOVED 2026-11-26 ~11:36 on her word ("Oo, tanggalin mo"): Manage → "…" → Delete → confirmed "Delete automation? This automation and its schedule will be removed."; /automations verified live "No automations yet." and after reload the "Your automations" section is gone (Morning Brief remains only as a catalog template with "Add"). Nothing else changed on that account. The "Initial Greeting Exchange" test chat is also on that account.

## §15 — Fresh grok re-check (2026-12-01 09:21–09:26, device browser, Fable AI account, hands-on — 3 test messages on Fast, "Hi" + "What is 17 times 19?" + "Show the working step by step, in detail, with a few different methods."; test chat "Initial Greeting Exchange" at /c/3714ca57-7524-4362-8d56-13c065e3ad45)
Purpose: settle the disputes from the Dec 1 Janna audit (which claimed many deltas without visiting grok.com). Corrections to §14 are marked CORRECTION.

1. SHORT BUBBLE: user bubble is a light-grey rounded shape, right-aligned; shape follows length — "Hi" renders as a near-circle (short capsule, one line); "What is 17 times 19?" is a wide single-line capsule; a longer 3-line message is a rounded rectangle with fully rounded corners. Capsule/rounded-rectangle, not a fixed circle — a very short message just looks circular because the pill shrinks to fit one word.
2. THINKING — CORRECTION to §14 item 2: while generating, the status region reads exactly "Thinking" — NO sub-line ("Planning next moves" was observed Nov 26 but NOT Dec 1; Fast streams almost instantly so the visible phase is sub-second) and NO elapsed-time timer/seconds counter. After each reply finishes there is NO "Thought for Xs" line under any of the three replies — nothing of the kind appears. The fresh evidence wins: Janna must show bare "Thinking" only.
3. FOLLOW-UP PILLS: right-aligned, stacked vertically (one per line), below the reply and above the composer — NOT left-aligned. First pill grey-filled with a small blue play triangle to its left; second white with a thin outline. They do NOT appear after every reply: none after "Hi" (reply "Hi! How can I help you today?"), even though Appearance > "Show suggestions" is ON. After the 17×19 reply they were "Explore prime factorization methods" and "Learn about mental math tricks"; after the follow-up they changed to "Explore algebraic identities" and "Mental math techniques". After RELOAD the pills are GONE — the composer sits directly under the reply's action icons.
4. STOP BUTTON — CORRECTION to §14 item 4: while generating, the composer's right-end control becomes a light-grey CIRCLE containing a black SQUARE (a rounded-corner square glyph). Neither a solid black square nor a solid black circle — a grey circular button with a black square inside it. It replaces the blue Send/voice button at the composer's right end.
5. PER-CHAT URL + RELOAD: the URL changes immediately on send to a per-chat address (/c/<uuid>, with a changing ?rid=… parameter on each send). After reload the SAME chat reopened automatically at the same URL with the full 3-message history.
6. CHAT TITLE: auto-generated as "Initial Greeting Exchange" — a model-generated summary, NOT "Hi". It appears in the centered pill in the top header bar (with a "•••" menu and sidebar toggle beside it) and as the browser tab title "Initial Greeting Exchange - Grok". At phone width it fits fully and is NOT truncated. Longer titles in the sidebar list DO truncate with an ellipsis (e.g. "Python vs JavaScript Comp…").
7. MODEL PICKER: bottom-sheet list, each model a name in black with ONE grey description line beneath; a checkmark ✓ marks the selected model; NO icons beside model names. Top to bottom: Fast — "Quick responses" (selected); Build — "Build apps and sites"; Auto — "Chooses Fast or Expert"; Expert — "Thinks hard"; Heavy — "Team of Experts"; then a divider, then Premium — "Unlock extended capabilities" with a black pill button "Save 50%". Names and descriptions are consistent (one description each). Visually there is NO "Requires SuperGrok" badge on any row, but tapping Expert opened a "The Ultimate AI Subscription — Pay for 1 month, get 1 free" paywall (URL gained #subscribe), confirming Auto/Expert/Heavy require SuperGrok.
8. SETTINGS (mobile): full-screen dialog (URL gains ?_s=home). Sections are navigated as a vertical single-column LIST, not tabs: a "Settings" header with X, a "Search" box, then icon + label rows — Account, Appearance, Behavior, Notifications, Customize, Connect Apps, Skills, Automations, Data Controls. Tapping a section drills in (URL ?_s=appearance / ?_s=behavior) with a "‹ Back" button. Rows inside a section sit in rounded white cards: the label (bold) with its grey description stacked underneath on the left, and the control (toggle switch or dropdown pill, e.g. Theme "System ⌄") at the right, side-by-side. Examples: Appearance — "Theme / System", "Wrap Long Code Blocks / Wrap long lines in code blocks by default" (toggle on, black), "Reduce motion" (off), "Show suggestions / Starter prompts on new chats and follow-ups under replies" (on); Behavior — "Sending" group ("Require Ctrl+Enter to Submit", off) and "Voice" group ("Allow call transcription", on; "Default Grok Voice / Ara", "Default Call Voice / Ara") plus the footnote "Changes apply from Grok's next reply, even during a call." YES, there is large empty space at the bottom — roughly 40% of the screen is empty on the Settings home list and ~half inside sections; inside sections a fixed bottom bar reads "Get 50% off Premium / Upgrade". The half-empty dialog is NORMAL on grok, not a bug.
9. SIDEBAR: Settings is NOT reachable by scrolling the sidebar — there is NO Settings row in it at all. At phone width the sidebar is a slide-over panel (~2/3 of screen width) whose entire content fits on screen without scrolling: "New chat" button, Library, "Grok Bot" (expanded: Create a bot), "Projects" (expanded: New Project), "Chats" (expanded: chat list incl. the current "Initial Greeting Exchange", plus "Show more"), then a large empty gap, then "Get Black Friday Offer" and the "Fable AI" account button at the very bottom. Settings is one tap deeper: the "Fable AI" account button opens a menu — "Fable AI / aiofficialfable@gmail.com", Dashboard, Settings (gear), Help, Upgrade plan, Sign out.
10. COMPOSER: identical placeholder in both places: "Ask anything..." — on the home screen ("What's on the agenda today?") and inside the conversation. (The composer's accessible name is "Ask Grok anything", but the visible placeholder text is "Ask anything...".)
11. Incidental: pressing Enter in the composer did NOT submit "Hi" — the blue Send button (up-arrow in a blue circle) had to be clicked; the "Require Ctrl+Enter to Submit" setting was OFF. Home screen also shows "Grok Bot" and "Private" toggles top-center, "Create an image" and "Write or edit" shortcuts, and a "View in the Grok app / Open Grok" banner. Reply action icons under each answer are copy, thumbs-up, thumbs-down, and "•••". No settings were changed and nothing was toggled during this audit.

### v75 fixes from this review (built locally 2026-12-01, NOT pushed — see BUILD-REPORT.md v75)
- Bare "Thinking" (no sub-step, no timer, no "Thought for Xs"); grey-circle Stop with black square glyph; hash routing #/c/<id> + reload restore + per-chat document.title (Janna's static-site equivalent of grok's /c/<id>); picker rows show label + real catalog note + checkmark, no radio; phone Settings home list (≤700px) with 9 icon rows + drill-in "‹ Settings" back; title pill max-width 56vw; missing-CSS cluster (~50 classes) added so Connect Apps/Automations names stack above descriptions, pills are styled, Data Controls buttons are gapped; missing i-clock/i-user/i-bell/i-database sprite symbols added; Customize copy no longer mentions grok.com; backend greeting now grok's exact "Hi! How can I help you today?" with a no-emoji greeting rule. Documented adaptations added: per-chat URLs are hash-based (static site, no server routing); Settings home list exists only at ≤700px (desktop keeps the nav column, which grok desktop also has).

## §16 — Qwen-style chain of thoughts (her order 2026-12-01, DELIBERATE departure from grok)
- Reference: chat.qwen.ai, verified live 2026-12-01 (device browser, signed-in session as-is, default model Qwen3.7-Plus, Thinking Auto, Tools on; chat https://chat.qwen.ai/c/c926e0cd-9f6a-4630-9cdf-f7937a52654e). During generation the row shows ONE step at a time (grey lightbulb-outline + current step title in grey, truncated with "…", + right chevron + "Skip" link at the far right). After completion it collapses to a PERSISTENT one-line row above the answer (lightbulb + "Thinking completed" + right chevron) — it does NOT vanish. No timer, no "Thought for Xs" anywhere. Tapping the row opens a scrollable bottom sheet (rounded top corners, drag handle, X close) rendering the chain as a vertical timeline (connecting line; each step = checkmark-in-circle + bold title + smaller grey body text); the sheet ends with lightbulb + "Thinking completed". Even "Hi" gets a chain (1 step). The math question's chain had 3 steps; answer 159 eggs, correct.
- Janna v76 (built locally 2026-12-01, NOT pushed): same shape — live step row + Skip, persistent "Thinking completed" row above the answer, bottom-sheet timeline. HONEST DIFFERENCE: Qwen's steps come from the model's own thinking, with body text per step. Janna's backend gets no per-step bodies from its models — its steps are the backend's own prompt-classified stage labels (analysis → thinking → writing), titles only — so Janna's sheet shows TITLES ONLY and invents no body copy. Skip hides the chain for that message and stores nothing; a failed run keeps no row.
- DEPARTURE NOTE: grok shows a bare "Thinking" while generating and NOTHING after a reply (§15). Janna now keeps a persistent chain row by her explicit order ("Oo, Qwen-style (mananatili)", 2026-12-01). Do NOT "fix" this back to grok parity without her word.

## §17 — Grok home: pills + two-row composer (her grok.com screenshot, 2026-12-01 ~19:57)
- Grok home (dark, signed-out): four shrink-to-fit pills stacked LEFT-aligned above the composer — "Try Premium" (blue, grok mark), "Make an image", "Create a video", "Build App" — then the composer below: text row on top ("Ask anything"), controls row below: "+" circle, "Fast ⌄" (lightning) model picker, mic in a dark circle, white "Speak" pill (wave icon + "Speak") at the right. Empty input: no Send visible.
- Janna v78 (built locally 2026-12-01, NOT pushed): pills use Janna's own rotating pool — no "Try Premium" (no premium in Janna), no "Create a video" (Janna cannot generate video); model picker keeps the real model name (never "Fast"); Speak keeps Janna's voice-mode behaviour. Pills sit above the composer, like grok. See BUILD-REPORT v78.
