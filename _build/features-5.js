/* Google Ads feature guides, part 5: Tracking and measurement. Checked December 2026. */
window.FEATURES = (window.FEATURES || []).concat([
  {
    id: "conversion-action-create",
    name: "Create a website conversion action",
    cat: "Tracking and measurement",
    aka: ["conversion tracking", "add conversion", "conversion tag", "new conversion action"],
    what: "A conversion action tells Google Ads which website event counts as a result, such as a purchase, lead form or booking.",
    why: "Without one, Google Ads only knows about clicks and cannot report cost per lead or let Smart Bidding optimise for real results.",
    where: [
      { tool: "Google Ads", path: ["Goals", "Conversions", "Summary", "+ Create conversion action"] }
    ],
    howto: [
      "Open Goals, then Summary, and click + Create conversion action.",
      "Choose 'Conversions on a website' as the data source and enter your website domain.",
      "Click Scan so Google Ads checks whether the Google tag is already on your site.",
      "Pick a suggested event or choose + Create conversion manually (advanced) for full control.",
      "Set the goal category, conversion name, value, count (One for leads, Every for sales) and click-through window.",
      "Choose whether it is a Primary action (used for bidding) or Secondary (observe only), then click Done and Save and continue.",
      "Install the tag or event snippet using the instructions shown, or send them to your developer."
    ],
    results: {
      label: "Check it is recording",
      steps: [
        "Go to Goals, then Summary, and find the action in its goal.",
        "Read the status column: Recording conversions, Awaiting conversions, Needs attention or Misconfigured.",
        "Add the Conversions and Cost / conv. columns to your Campaigns view to see results by campaign."
      ]
    },
    tips: [
      "Status can take a few hours to update; a brand-new action usually shows Awaiting conversions for up to 48 hours.",
      "Codeless (URL or event-based) actions cannot pass dynamic values; use an event snippet or GTM for real order values.",
      "Do not track the same event twice as primary (for example a Google tag action plus a GA4 import)."
    ],
    lessons: ["2.3", "2.4"]
  },
  {
    id: "conversion-goals",
    name: "Set primary and secondary conversions and goals",
    cat: "Tracking and measurement",
    aka: ["primary conversion", "secondary conversion", "account-default goals", "custom goals", "include in conversions"],
    what: "Conversion actions are grouped into goals (Purchases, Submit lead forms and so on). Each action is Primary or Secondary, and goals can be account-default or campaign-specific.",
    why: "This decides what fills the Conversions column and what Smart Bidding optimises for, so it protects bidding from soft actions like page views.",
    where: [
      { tool: "Google Ads", path: ["Goals", "Conversions", "Summary"] },
      { tool: "Google Ads", path: ["Campaigns", "Settings", "Goals"] }
    ],
    howto: [
      "Open Goals, then Summary, and click Edit goal next to a goal.",
      "Set each action to Primary or Secondary (observe only) under conversion action optimisation, then save.",
      "Use the goal's menu to turn 'Use as account-default goal' on for goals every campaign should bid towards.",
      "Expand Custom goals at the bottom of the page and click Add custom goal to combine specific actions.",
      "In a campaign's Settings, open Goals and choose account-default goals or campaign-specific goals, including one custom goal."
    ],
    results: {
      label: "See what each counts",
      steps: [
        "Primary actions in active goals appear in the Conversions column; all actions appear in All conv.",
        "Segment the Campaigns table by Conversions › Conversion action to see which action drives the numbers."
      ]
    },
    tips: [
      "A campaign can use only one custom goal at a time.",
      "Actions inside a custom goal are used for bidding even if set as Secondary.",
      "Changing primary actions resets what Smart Bidding learns; expect a new learning period."
    ],
    lessons: ["2.3", "1.3"]
  },
  {
    id: "google-tag-install",
    name: "Install the Google tag and conversion linker",
    cat: "Tracking and measurement",
    aka: ["gtag", "gtag.js", "global site tag", "sitewide tag", "AW- tag"],
    what: "The Google tag (gtag.js, ID starting AW-) is one piece of code on every page that sends visits and conversions to Google Ads; the conversion linker stores the ad click ID in first-party cookies.",
    why: "It is the base layer for conversion tracking, remarketing and enhanced conversions, and it keeps attribution working as third-party cookies disappear.",
    where: [
      { tool: "Google Ads", path: ["Tools", "Data manager", "Google tag", "Manage", "Installation instructions"] },
      { tool: "Google Ads", path: ["Goals", "Summary", "+ Create conversion action"] }
    ],
    howto: [
      "Open Tools, then Data manager, find the Google tag and click Manage.",
      "Click Installation instructions next to Your Google tag.",
      "Choose Install manually to copy the gtag.js code, or pick your website builder or Google Tag Manager.",
      "Paste the code immediately after the opening head element on every page of the site.",
      "If you use Google Tag Manager, add a Google tag in the container and a Conversion Linker tag firing on All Pages."
    ],
    results: {
      label: "Check the tag is live",
      steps: [
        "Return to the Google tag in Data manager and check the tag quality and coverage status.",
        "Open tagassistant.google.com, enter your URL and confirm the AW- tag fires on each page."
      ]
    },
    tips: [
      "If the Google tag itself loads on every page, a separate Conversion Linker tag is not required.",
      "Install it only once; duplicate tags cause double-counted conversions.",
      "For EEA and UK visitors, load it with consent mode."
    ],
    lessons: ["2.4"]
  },
  {
    id: "gtm-conversion-tag",
    name: "Add a Google Ads conversion tag in Tag Manager",
    cat: "Tracking and measurement",
    aka: ["GTM", "Google Tag Manager", "conversion tracking tag", "conversion linker", "publish container"],
    what: "In Google Tag Manager you add a 'Google Ads Conversion Tracking' tag using the Conversion ID and Conversion label from your conversion action, plus a Conversion Linker tag.",
    why: "You can track forms, clicks and purchases without editing site code each time, and test before anything goes live.",
    where: [
      { tool: "Google Tag Manager", path: ["Workspace", "Tags", "New", "Google Ads", "Google Ads Conversion Tracking"] },
      { tool: "Google Ads", path: ["Goals", "Summary", "conversion action", "Tag setup", "Use Google Tag Manager"] }
    ],
    howto: [
      "In Google Ads, open the conversion action, choose Tag setup and Use Google Tag Manager to copy the Conversion ID and Conversion label.",
      "In Tag Manager, click Tags, then New, and choose Google Ads Conversion Tracking as the tag type.",
      "Paste the Conversion ID and Conversion label, and map value, currency and transaction ID variables if you have them.",
      "Add a trigger such as a thank-you page view or form submission event, then save.",
      "Create a Conversion Linker tag with the All Pages trigger if your Google tag does not already load site-wide.",
      "Click Preview to test, then Submit, add a version name and click Publish."
    ],
    results: {
      label: "Confirm it fires",
      steps: [
        "In Preview mode, complete the conversion and check the tag shows under Tags Fired.",
        "After publishing, check the action's status in Goals › Summary within a few hours."
      ]
    },
    tips: [
      "Nothing goes live until you click Submit and Publish.",
      "Pass a transaction ID for purchases so duplicate thank-you page loads are not counted twice."
    ],
    lessons: ["2.4"]
  },
  {
    id: "tag-assistant",
    name: "Test tags with Tag Assistant and GTM Preview",
    cat: "Tracking and measurement",
    aka: ["Tag Assistant", "GTM preview", "debug mode", "Troubleshoot tag", "test conversion"],
    what: "Tag Assistant (tagassistant.google.com) opens your site in a debug session and shows which Google tags fire and what data they send; GTM Preview uses the same tool.",
    why: "You catch missing triggers, wrong labels and duplicate tags before they cost you weeks of bad data.",
    where: [
      { tool: "Tag Assistant", path: ["tagassistant.google.com", "Add domain", "Connect"] },
      { tool: "Google Tag Manager", path: ["Workspace", "Preview"] },
      { tool: "Google Ads", path: ["Goals", "Summary", "conversion action", "Troubleshoot"] }
    ],
    howto: [
      "Go to tagassistant.google.com, click Add domain, enter your site URL and click Connect.",
      "Browse to the conversion page in the window that opens and complete a test conversion.",
      "Back in Tag Assistant, check the Google Ads tag fired and the conversion ID, label and value are correct.",
      "In Tag Manager, click Preview to run the same check on unpublished changes.",
      "For an Unverified or inactive action in Google Ads, click Troubleshoot next to its status to start a guided test."
    ],
    results: {
      label: "See the test outcome",
      steps: [
        "Tag Assistant lists each tag, its hits and any errors with suggested fixes.",
        "A verified test usually updates the action's status in Google Ads within about 30 minutes; full diagnostics can take 24 to 48 hours."
      ]
    },
    tips: [
      "Ad blockers and strict browser privacy settings can stop the debug session connecting.",
      "Tag Assistant does not support AMP pages."
    ],
    lessons: ["2.5"]
  },
  {
    id: "enhanced-conversions-web",
    name: "Turn on enhanced conversions for web",
    cat: "Tracking and measurement",
    aka: ["enhanced conversions", "EC", "user-provided data", "customer data use"],
    what: "Enhanced conversions send hashed first-party data such as email or phone from your conversion page to match more conversions to ad clicks. Since June 2026 enhanced conversions for web and for leads are one on/off setting.",
    why: "It recovers conversions lost to cookie limits and cross-device journeys, giving bidding more accurate data.",
    where: [
      { tool: "Google Ads", path: ["Goals", "Settings", "Customer data use"] },
      { tool: "Google Tag Manager", path: ["Tags", "Google tag", "Configuration settings", "User-provided data"] }
    ],
    howto: [
      "Open Goals, then Settings, and expand Customer data use.",
      "Tick Turn on enhanced conversions, then click Agree and save and accept the customer data terms.",
      "Make sure your Google tag or GTM collects the email or phone on the conversion page (automatic detection, CSS selectors or code).",
      "In Tag Manager, add user-provided data to the Google tag or the conversion tag if you use GTM.",
      "Opt individual conversion actions out in their settings if needed."
    ],
    results: {
      label: "Check enhanced conversions status",
      steps: [
        "Go to Goals, then Summary, open the conversion action and click Diagnostics to see the enhanced conversions health checks.",
        "About 30 days after it starts working, the impact of enhanced conversions appears in the conversion action table."
      ]
    },
    tips: [
      "Imported GA4 key events cannot use enhanced conversions; use a Google Ads conversion action.",
      "Healthcare and other sensitive sites must check data is collected with consent and that personal health information is never sent.",
      "Older guides mention choosing a method (Google tag, GTM or API); that choice was removed in 2026."
    ],
    lessons: ["7.1"]
  },
  {
    id: "enhanced-conversions-leads",
    name: "Set up enhanced conversions for leads",
    cat: "Tracking and measurement",
    aka: ["ECL", "enhanced conversions for leads", "lead conversion import", "offline lead tracking"],
    what: "Enhanced conversions for leads captures hashed email or phone when a lead form is submitted, then matches later sales you upload from your CRM to the original ad click. In 2026 it merged into the single enhanced conversions setting.",
    why: "You can bid on leads that became customers, not just form fills, without relying on storing GCLIDs.",
    where: [
      { tool: "Google Ads", path: ["Goals", "Settings", "Customer data use"] },
      { tool: "Google Ads", path: ["Goals", "Summary", "+ Create conversion action", "Conversions offline"] },
      { tool: "Google Ads", path: ["Tools", "Data manager", "+ Connect Product"] }
    ],
    howto: [
      "Turn on enhanced conversions in Goals › Settings › Customer data use and accept the data terms.",
      "Make sure your lead form page sends hashed email or phone through the Google tag or GTM.",
      "Create an offline conversion action for the CRM stage you care about, such as Qualified lead or Closed won.",
      "Connect your CRM in Data manager, or upload a file or schedule, with the same email or phone and the conversion time.",
      "Upload regularly, ideally daily."
    ],
    results: {
      label: "Check lead matching",
      steps: [
        "Open the offline conversion action in Goals › Summary and click Diagnostics to see upload results and match rates.",
        "Add the offline action as a column, or make it Primary to see it in Conversions."
      ]
    },
    tips: [
      "Conversions uploaded more than 63 days after the click are not imported.",
      "Since June 2026, API uploads must use the Data Manager API rather than the Google Ads API.",
      "Never send health details in CRM uploads; healthcare advertisers cannot use sensitive data for personalised advertising."
    ],
    lessons: ["7.2"]
  },
  {
    id: "offline-conversion-import",
    name: "Import offline conversions",
    cat: "Tracking and measurement",
    aka: ["OCI", "offline conversion import", "upload conversions", "CRM conversions", "GCLID import"],
    what: "Offline conversion import sends sales or qualified leads from your CRM or spreadsheet back into Google Ads, matched by GCLID or by hashed customer data. Google now treats GCLID-only file imports as legacy and recommends Data Manager.",
    why: "Bidding learns which clicks produced real revenue, not just form fills or calls.",
    where: [
      { tool: "Google Ads", path: ["Goals", "Conversions", "Uploads"] },
      { tool: "Google Ads", path: ["Tools", "Data manager", "+ Connect Product"] }
    ],
    howto: [
      "Create an offline conversion action in Goals › Summary › + Create conversion action, choosing Conversions offline.",
      "In Data manager, click + Connect Product and choose HubSpot, Salesforce, Google Sheets, BigQuery, SFTP or another source.",
      "Map the CRM stage or object to the conversion action and map the GCLID, email or phone, time and value fields.",
      "For manual uploads, use the search bar to open Uploads, download a template, fill it and upload it.",
      "Set a schedule (daily is best) for Sheets, HTTPS or SFTP sources."
    ],
    results: {
      label: "Check uploads worked",
      steps: [
        "Open Uploads or the Data manager connection to see each run's status, errors and rows imported.",
        "Check the offline action's status and Diagnostics in Goals › Summary.",
        "Uploaded conversions are credited to the click date, so earlier days' figures can change."
      ]
    },
    tips: [
      "GCLIDs expire after 90 days; you must store them when the lead is captured.",
      "The legacy Salesforce integration was retired in 2025; Salesforce now connects through Data manager.",
      "Each Salesforce object (Lead, Opportunity, Order) needs its own connection."
    ],
    lessons: ["7.4", "2.6"]
  },
  {
    id: "data-manager",
    name: "Connect data sources in Google Ads Data Manager",
    cat: "Tracking and measurement",
    aka: ["Data manager", "linked accounts", "product linking", "Google Ads Data Manager"],
    what: "Data manager is the Google Ads page for linking other Google products (GA4, Merchant Center, YouTube, Search Console) and first-party sources (CRMs, Sheets, BigQuery, cloud storage) and for managing the Google tag.",
    why: "One place to bring in customer lists and offline conversions without custom code, which feeds Customer Match and conversion bidding.",
    where: [
      { tool: "Google Ads", path: ["Tools", "Data manager"] },
      { tool: "Google Ads", path: ["Tools", "Data manager", "+ Connect Product"] }
    ],
    howto: [
      "Open Tools, then Data manager.",
      "Click + Connect Product and search for the source, such as HubSpot, Salesforce, Google Sheets or BigQuery.",
      "Choose Direct connection if offered and sign in to the source account to authorise access.",
      "Choose what to send: Customer Match lists or conversions, and map the fields.",
      "Set the refresh schedule and save the connection."
    ],
    results: {
      label: "Check connection health",
      steps: [
        "Data manager lists each connection with its status and last sync.",
        "Customer lists appear in Tools › Shared library › Audience manager; conversions appear in Goals › Summary."
      ]
    },
    tips: [
      "Salesforce direct connections support offline conversions but not Customer Match.",
      "HubSpot and Salesforce import about the last 14 days of data on the first run.",
      "Customer Match needs a list of at least 100 active matched users to serve."
    ],
    lessons: ["7.4", "12.1"]
  },
  {
    id: "consent-mode",
    name: "Set up consent mode v2",
    cat: "Tracking and measurement",
    aka: ["consent mode", "Google consent mode v2", "CMP", "cookie banner", "ad_user_data"],
    what: "Consent mode passes your visitors' cookie banner choices (ad_storage, analytics_storage, ad_user_data, ad_personalization) to Google tags, which adjust behaviour and model conversions from people who decline.",
    why: "Required for EEA and UK traffic to keep remarketing and measurement working, and it recovers lost conversions through modelling.",
    where: [
      { tool: "Google Tag Manager", path: ["Admin", "Container settings", "Enable consent overview"] },
      { tool: "Google Ads", path: ["Goals", "Summary", "conversion action", "Diagnostics"] }
    ],
    howto: [
      "Choose a Google-certified consent management platform (CMP) or build a banner that sets consent defaults before tags load.",
      "Set default consent to denied for EEA and UK visitors and update it when the visitor accepts.",
      "Install the CMP's Tag Manager template, or add gtag consent commands above the Google tag.",
      "Use Advanced mode (tags load and send cookieless pings) if you want full conversion modelling.",
      "Test in Tag Assistant that the consent state changes when you accept or decline the banner."
    ],
    results: {
      label: "Check consent mode status",
      steps: [
        "Go to Goals, then Summary, and look at the status of your conversion actions.",
        "Open an action's Diagnostics to see whether consent mode is implemented and whether modelling is active.",
        "Status can take 48 hours, sometimes up to two weeks, to appear."
      ]
    },
    tips: [
      "Basic mode blocks tags until consent, so there is less data for modelling.",
      "Without consent mode v2 signals, EEA audiences and remarketing lists stop growing."
    ],
    lessons: ["7.5"]
  },
  {
    id: "ga4-link",
    name: "Link Google Ads to GA4 and import conversions",
    cat: "Tracking and measurement",
    aka: ["Google Analytics link", "GA4 link", "import key events", "import goals", "Analytics audiences"],
    what: "Linking a GA4 property lets Google Ads import GA4 key events as conversions and use GA4 audiences, and lets GA4 show Google Ads cost and click data.",
    why: "You see on-site behaviour of ad traffic and can reuse GA4 audiences for remarketing.",
    where: [
      { tool: "Google Ads", path: ["Tools", "Data manager", "+ Connect Product", "Google Analytics (GA4) & Firebase"] },
      { tool: "Google Analytics", path: ["Admin", "Product links", "Google Ads links"] },
      { tool: "Google Ads", path: ["Goals", "Summary", "+ Create conversion action", "Google Analytics"] }
    ],
    howto: [
      "In Google Ads, open Tools, then Data manager, click + Connect Product and choose Google Analytics (GA4) & Firebase.",
      "Click Link next to the property, keep auto-tagging on and enable personalised advertising if you want audiences.",
      "Mark the events you want as key events in GA4 under Admin › Data display › Events.",
      "In Google Ads, start a new conversion action, choose Google Analytics as the source, select the key events and click Import and continue."
    ],
    results: {
      label: "See GA4 data in Ads",
      steps: [
        "Imported actions appear in Goals › Summary with the source shown as Google Analytics.",
        "GA4 audiences appear in Tools › Shared library › Audience manager.",
        "In GA4, check Advertising and the Google Ads reports for cost and clicks."
      ]
    },
    tips: [
      "Imports count only from the day you import; no history is added.",
      "Do not set a GA4 import and a Google Ads tag action for the same event both as Primary.",
      "You need Marketer (or Editor) access in GA4 and admin access in Google Ads."
    ],
    lessons: ["2.2", "8.0"]
  },
  {
    id: "attribution-settings",
    name: "Choose an attribution model and use attribution reports",
    cat: "Tracking and measurement",
    aka: ["attribution model", "data-driven attribution", "DDA", "last click", "conversion paths"],
    what: "The attribution model decides how credit for a conversion is shared between ad clicks. Google Ads now offers only Data-driven and Last click; first click, linear, time decay and position-based were retired in 2023.",
    why: "The right model gives fair credit to upper-funnel campaigns, and the reports show the routes people take before converting.",
    where: [
      { tool: "Google Ads", path: ["Goals", "Summary", "conversion action", "Edit settings", "Attribution"] },
      { tool: "Google Ads", path: ["Goals", "Attribution"] }
    ],
    howto: [
      "Open Goals, then Summary, and click the conversion action name.",
      "Click Edit settings, open Attribution and choose Data-driven or Last click, then save.",
      "Open Goals, then Attribution, to reach the attribution reports.",
      "Use Top paths and Path metrics to see common click sequences and days to conversion.",
      "Use Model comparison to compare cost per conversion and ROAS between two models before switching."
    ],
    results: {
      label: "Read attribution reports",
      steps: [
        "Overview shows how many conversions involve more than one campaign.",
        "Assisted conversions shows which campaigns help but rarely get last-click credit."
      ]
    },
    tips: [
      "A model change applies going forward and can shift Smart Bidding; change it during a quiet period.",
      "Google Ads attribution only sees Google ad interactions; GA4 and other tools will show different numbers."
    ],
    lessons: ["13.3", "12.4"]
  },
  {
    id: "conversion-diagnostics",
    name: "Check conversion status and diagnostics",
    cat: "Tracking and measurement",
    aka: ["conversion status", "tracking status", "unverified", "inactive tag", "misconfigured"],
    what: "Every conversion action has a status in the Conversions summary and a Diagnostics tab that lists problems such as missing tags, enhanced conversions issues or failed uploads.",
    why: "A broken tag silently starves Smart Bidding; checking status weekly catches it fast.",
    where: [
      { tool: "Google Ads", path: ["Goals", "Conversions", "Summary"] },
      { tool: "Google Ads", path: ["Goals", "Summary", "conversion action", "Diagnostics"] }
    ],
    howto: [
      "Open Goals, then Summary, and read the status next to each conversion action.",
      "Hover over a status to see the reason and suggested fix.",
      "Click the action name and open Diagnostics for detailed checks and recommendations.",
      "Click Troubleshoot to test the tag with Tag Assistant if it shows Unverified or inactive.",
      "After fixing, wait 24 to 48 hours and check again."
    ],
    results: {
      label: "Statuses to know",
      steps: [
        "Recording conversions: working.",
        "Awaiting conversions: new, paused campaigns or low traffic.",
        "Needs attention: partly working, with issues to fix.",
        "Misconfigured: conversions have stopped because of a setup error.",
        "Older help pages and accounts may still show Unverified, Inactive or No recent conversions."
      ]
    },
    tips: [
      "In 2026 Google began replacing Inactive and No recent conversions with Misconfigured and Awaiting conversions; labels vary by account.",
      "A sudden conversion drop with no status change can still be a tag firing on the wrong page; compare with your CRM."
    ],
    lessons: ["2.5", "8.4"]
  },
  {
    id: "server-side-gtm",
    name: "Set up a server-side Tag Manager container",
    cat: "Tracking and measurement",
    aka: ["sGTM", "server-side tagging", "server container", "tagging server", "first-party tagging"],
    what: "A server container in Google Tag Manager runs on your own cloud server (usually Google Cloud Run) and forwards data to Google Ads, GA4 and others from your domain.",
    why: "More control over what data leaves your site, longer-lasting first-party cookies and fewer losses to ad blockers.",
    where: [
      { tool: "Google Tag Manager", path: ["Admin", "Create container", "Server"] },
      { tool: "Google Cloud", path: ["Cloud Run", "Services"] }
    ],
    howto: [
      "In Tag Manager, create a new container and choose Server as the target platform.",
      "Choose Automatically provision tagging server and link a Google Cloud billing account, or follow the manual Cloud Run setup.",
      "Map a subdomain such as data.yoursite.com to the tagging server for first-party cookies.",
      "In your web container, set the Google tag's server container URL so data goes to your server.",
      "In the server container, add a Conversion Linker tag and a Google Ads Conversion Tracking tag, then preview and publish."
    ],
    results: {
      label: "Check the server works",
      steps: [
        "Open your tagging server URL with /healthy at the end; it should return ok.",
        "Use Preview in the server container to watch incoming requests and fired tags.",
        "Check conversion status in Google Ads › Goals › Summary."
      ]
    },
    tips: [
      "Automatic provisioning always uses the us-central1 region; use manual setup for another region.",
      "Cloud Run is a paid service; a production setup usually runs several instances.",
      "Server-side does not remove the need for consent."
    ],
    lessons: ["7.3"]
  },
  {
    id: "bigquery-transfer",
    name: "Send Google Ads data to BigQuery",
    cat: "Tracking and measurement",
    aka: ["BigQuery Data Transfer Service", "Google Ads transfer", "data warehouse", "BQ export"],
    what: "The BigQuery Data Transfer Service copies Google Ads reporting tables into BigQuery on a daily schedule.",
    why: "You keep your own history, join ad data with CRM or sales data and build custom reports without API code.",
    where: [
      { tool: "Google Cloud", path: ["BigQuery", "Data transfers", "Create transfer", "Google Ads"] }
    ],
    howto: [
      "Create or choose a Google Cloud project with billing and the BigQuery Data Transfer API enabled.",
      "Create a BigQuery dataset to receive the tables.",
      "In BigQuery, open Data transfers, click Create transfer and choose Google Ads as the source.",
      "Enter the Google Ads customer ID or manager account ID, the dataset and the schedule.",
      "Set the refresh window (default 7 days, up to 30) so late conversions are updated, then save and authorise.",
      "Schedule a backfill to load past dates if you need history."
    ],
    results: {
      label: "Check the transfer",
      steps: [
        "Open the transfer in Data transfers to see run history, successes and errors.",
        "Query the new tables in the dataset, or connect them to Looker Studio."
      ]
    },
    tips: [
      "The most frequent schedule is once every 24 hours.",
      "The account used needs read access to the Google Ads account or manager account.",
      "BigQuery storage and queries are billed by Google Cloud."
    ],
    lessons: ["7.6"]
  },
  {
    id: "cross-domain",
    name: "Set up cross-domain measurement",
    cat: "Tracking and measurement",
    aka: ["cross-domain tracking", "linker", "third-party checkout", "multiple domains"],
    what: "Cross-domain measurement adds a linker parameter to links between your domains so the Google tag keeps the same click and session when a visitor moves, for example, from your site to a separate checkout or booking domain.",
    why: "Conversions on the second domain are still credited to the original ad click instead of being lost or counted as referrals.",
    where: [
      { tool: "Google Ads", path: ["Tools", "Data manager", "Google tag", "Manage", "Configure your domains"] },
      { tool: "Google Analytics", path: ["Admin", "Data streams", "Configure tag settings", "Configure your domains"] },
      { tool: "Google Tag Manager", path: ["Google tags", "Google tag name", "Configure your domains"] }
    ],
    howto: [
      "Install the same Google tag on every page of each domain, including the checkout or booking site.",
      "Open the Google tag settings (from Data manager in Google Ads, or the data stream in GA4).",
      "Click Configure your domains and add each domain with a match type such as 'contains', then save.",
      "Click a link from one domain to the other and confirm the URL carries a _gl parameter."
    ],
    results: {
      label: "Confirm it works",
      steps: [
        "Use Tag Assistant across both domains to check the same tag and click data pass through.",
        "In GA4, check that your own domains no longer appear as referral sources.",
        "Watch conversions on the second domain appear against campaigns in Google Ads."
      ]
    },
    tips: [
      "Google tag settings are shared, so changes affect GA4 and Google Ads at the same time.",
      "If the checkout platform will not let you add your tag, use offline import or the platform's own Google Ads integration."
    ],
    lessons: ["9.5"]
  },
  {
    id: "auto-tagging-gclid",
    name: "Turn on auto-tagging and store the GCLID",
    cat: "Tracking and measurement",
    aka: ["auto-tagging", "GCLID", "Google click ID", "gbraid", "wbraid"],
    what: "Auto-tagging adds a click ID (gclid, or gbraid/wbraid on some iOS traffic) to your landing page URL on every ad click. Storing it with each lead lets you send sales back later.",
    why: "It powers conversion tracking, the GA4 link and offline conversion import.",
    where: [
      { tool: "Google Ads", path: ["Admin", "Account settings", "Auto-tagging"] }
    ],
    howto: [
      "Open Admin, then Account settings, and expand Auto-tagging.",
      "Tick 'Tag the URL that people click through from my ad' and click Save.",
      "Click an ad preview or test URL and check the landing page loads with gclid= in the address.",
      "Add a hidden field to your forms and fill it from the gclid URL parameter or the _gcl_aw cookie.",
      "Save the GCLID in your CRM record with the lead so it can be uploaded later."
    ],
    results: {
      label: "Check the click ID",
      steps: [
        "Submit a test lead from an ad click and confirm the GCLID appears in your CRM.",
        "In GA4, confirm Google Ads traffic shows as google / cpc rather than unassigned."
      ]
    },
    tips: [
      "A few sites reject unknown URL parameters; test that pages still load with gclid added.",
      "Redirects that strip parameters break auto-tagging.",
      "GCLIDs can be uploaded for up to 90 days after the click."
    ],
    lessons: ["2.6", "11.5"]
  },
  {
    id: "url-options",
    name: "Add tracking templates, final URL suffix and ValueTrack",
    cat: "Tracking and measurement",
    aka: ["URL options", "UTM tags", "ValueTrack parameters", "tracking template", "final URL suffix"],
    what: "Tracking templates, final URL suffixes and ValueTrack parameters such as {campaignid} or {keyword} add tracking information to your landing page URLs automatically.",
    why: "Your CRM, call tracking or analytics tool can record which campaign, keyword and device each lead came from.",
    where: [
      { tool: "Google Ads", path: ["Admin", "Account settings", "Tracking"] },
      { tool: "Google Ads", path: ["Campaigns", "Settings", "Campaign URL options"] },
      { tool: "Google Ads Editor", path: ["Campaign", "Tracking template"] }
    ],
    howto: [
      "Open Admin, then Account settings, and expand the tracking section.",
      "Enter parameters in Final URL suffix, for example utm_source=google&utm_medium=cpc&utm_campaign={campaignid}.",
      "Add a Tracking template only if a third-party click tracker needs one, and include {lpurl} so the landing page still loads.",
      "Override at campaign, ad group or ad level under Campaign URL options where needed.",
      "Click Test to check the final URL, then save."
    ],
    results: {
      label: "Check the parameters arrive",
      steps: [
        "Click an ad preview and check the landing page URL carries your parameters.",
        "In GA4 or your CRM, check the campaign and keyword fields fill in."
      ]
    },
    tips: [
      "Lower-level settings override higher ones; an ad group suffix replaces the account one.",
      "Changing a tracking template or suffix does not send ads back for review.",
      "Keep auto-tagging on; manual UTMs supplement it rather than replace it."
    ],
    lessons: ["11.5"]
  }
]);
