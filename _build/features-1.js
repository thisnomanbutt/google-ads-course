/* Google Ads feature guides, part 1: Account, access and policy. Checked December 2026. */
window.FEATURES = (window.FEATURES || []).concat([
  {
    id: "account-create",
    name: "Create a Google Ads account in Expert mode",
    cat: "Account, access and policy",
    aka: ["new Google Ads account", "skip Smart campaign", "Expert mode", "switch to Expert mode"],
    what: "Creates a new Google Ads account with full controls, instead of the simplified Smart mode that pushes you into a Smart campaign on day one.",
    why: "Expert mode gives you every campaign type and setting. Getting time zone and currency right at sign-up matters because neither can be changed later.",
    where: [
      { tool: "Google Ads", path: ["ads.google.com", "Start now", "Account setup"] },
      { tool: "Google Ads", path: ["Settings icon (top right)", "Switch to Expert Mode"] }
    ],
    howto: [
      "Go to ads.google.com and click Start now, signing in with the Google account the business will own long term.",
      "Look for the option to switch to Expert mode or create an account without a campaign before Google asks you to build a Smart campaign.",
      "Choose the billing country, time zone and currency that match how the business reports and pays.",
      "Confirm the account details and add billing when prompted (see 'Set up billing').",
      "If you ended up in Smart mode, click the Settings icon at top right and select Switch to Expert Mode."
    ],
    results: { label: "Confirm the account details", steps: ["Open Admin › Account settings to check the account name, time zone and currency.", "Note the 10-digit customer ID at the top of the screen; you will need it for linking and support."] },
    tips: [
      "Time zone and currency are fixed for a normal account; to change them you must create a new account, and history does not move with copied campaigns.",
      "The exact wording of the skip-campaign link changes often; if you cannot see it, finish sign-up and use Switch to Expert Mode."
    ],
    lessons: ["2.1"]
  },
  {
    id: "manager-account",
    name: "Create a manager account (MCC) and link a client account",
    cat: "Account, access and policy",
    aka: ["MCC", "My Client Center", "manager account", "link request", "agency account"],
    what: "A manager account is a Google Ads account that holds no campaigns of its own but lets you see and manage many client accounts with one sign-in.",
    why: "Agencies and in-house teams can switch between accounts, share access, run cross-account reports and keep client billing separate.",
    where: [
      { tool: "Google Ads", path: ["ads.google.com/home/tools/manager-accounts", "Create a manager account"] },
      { tool: "Google Ads", path: ["Accounts", "Sub-account settings", "+ (plus)", "Link existing account"] },
      { tool: "Google Ads", path: ["Admin", "Access and security", "Managers"] }
    ],
    howto: [
      "Go to the Google Ads manager accounts page and click Create a manager account, choosing a name, country, time zone and currency.",
      "Sign in to the new manager account, click the Accounts icon, then Sub-account settings.",
      "Click the plus button and choose to link an existing account, or create a new client account here.",
      "Enter the client's customer ID (one per line) and click Send request.",
      "Ask the client admin to accept in their account under Admin › Access and security › Managers, or from the email invitation."
    ],
    results: { label: "Check the link status", steps: ["In the manager account, open Accounts › Sub-account settings to see linked and pending accounts.", "Use 'Sent link requests' at the top of that page to see or withdraw pending invites."] },
    tips: [
      "A client account can be linked to up to five manager accounts, and a hierarchy can be at most six levels deep.",
      "Linking does not give the manager administrative ownership by default; the client must grant it in their account."
    ],
    lessons: ["10.1"]
  },
  {
    id: "user-access",
    name: "Add users and set access levels",
    cat: "Account, access and policy",
    aka: ["invite user", "account access", "user permissions", "remove user"],
    what: "Invites people by email to a Google Ads account with one of these levels: Admin, Standard, Read only, Billing or Email only.",
    why: "Each person gets only the access they need, so you can share reports or billing without risking edits, and remove people cleanly when they leave.",
    where: [
      { tool: "Google Ads", path: ["Admin", "Access and security", "Users", "+ (plus)"] }
    ],
    howto: [
      "Click Admin in the left navigation, then Access and security.",
      "On the Users tab, click the plus button.",
      "Enter the person's email address and choose an access level: Admin, Standard, Read only, Billing or Email only.",
      "Click Send invitation; complete the 'Confirm it's you' check if Google asks.",
      "To change a level later, use the arrow next to the user's access level; to remove them, use the Actions column."
    ],
    results: { label: "See who has access", steps: ["The Users tab lists everyone with access and their level.", "Pending invitations are listed separately until the person accepts."] },
    tips: [
      "Keep at least two Admins so you are never locked out of the account or tag settings.",
      "Admins can see billing in Google Ads, but people on the payments profile are managed separately in Google payments."
    ],
    lessons: ["10.1", "2.1"]
  },
  {
    id: "security-2sv",
    name: "Turn on two-step verification and account security",
    cat: "Account, access and policy",
    aka: ["2SV", "2-Step Verification", "multi-party approval", "MPA", "confirm it's you"],
    what: "Security settings that require a second sign-in step for Google Ads, plus multi-party approval, where a second Admin must approve user invites, removals and access-level changes.",
    why: "Hijacked Google Ads accounts are used to run fraudulent ads on your card. 2SV and multi-party approval make a takeover much harder.",
    where: [
      { tool: "Google Ads", path: ["Admin", "Access and security", "Security"] }
    ],
    howto: [
      "Click Admin, then Access and security, and select Security from the navigation panel.",
      "Under 'Verification during sign-in', select 2-Step Verification and click Get started.",
      "Follow the prompts to set up a phone, authenticator app or passkey on your Google account.",
      "In a manager account, require 2-Step Verification for users of owned sub-accounts from the same Security page.",
      "When a user change triggers multi-party approval, ask another Admin to approve it in Admin › Access and security."
    ],
    results: { label: "Review security and approvals", steps: ["The Security page shows the current authentication method.", "Pending multi-party approval requests appear in Access and security; requests can be pending, approved, denied, revoked or expired."] },
    tips: [
      "Turning off 2SV does not stop 'Confirm it's you' challenges for sensitive actions such as inviting Admins or large budget changes.",
      "Multi-party approval needs a second Admin to respond, so keep at least two active Admins."
    ],
    lessons: ["2.1", "1.5"]
  },
  {
    id: "billing-setup",
    name: "Set up billing and see invoices",
    cat: "Account, access and policy",
    aka: ["payment method", "automatic payments", "manual payments", "monthly invoicing", "billing documents"],
    what: "Sets the payments profile, payment method and payment setting (automatic, manual prepay, or monthly invoicing if approved), and stores your invoices, statements and receipts.",
    why: "Ads only run with valid billing, and accountants need correct documents. Choosing the right payment setting protects cash flow.",
    where: [
      { tool: "Google Ads", path: ["Billing", "Settings"] },
      { tool: "Google Ads", path: ["Billing", "Summary"] },
      { tool: "Google Ads", path: ["Billing", "Documents"] },
      { tool: "Google Ads", path: ["Billing", "Transactions"] }
    ],
    howto: [
      "Click Billing in the left navigation, then Settings, to create or choose a payments profile.",
      "Enter the payer details: Organisation or Individual account type, legal name and address, exactly as on official documents.",
      "Choose the payment setting: automatic payments (charged after costs) or manual payments (prepay); monthly invoicing needs a Google approval.",
      "Add a payment method such as a card or bank account, then save.",
      "Add any other payments profile users in Google payments if accountants need direct access."
    ],
    results: { label: "Find invoices and charges", steps: ["Billing › Summary shows costs, payments and the current balance.", "Billing › Documents lets you filter and download invoices, statements and receipts.", "Billing › Transactions lists past payments, credits and adjustments."] },
    tips: [
      "The payer name and account type must match the documents you will use for advertiser verification.",
      "Which document you get (invoice, statement or receipt) depends on your billing country and payment setting."
    ],
    lessons: ["2.1", "0.7"]
  },
  {
    id: "advertiser-verification",
    name: "Complete advertiser verification",
    cat: "Account, access and policy",
    aka: ["identity verification", "business operations verification", "verify advertiser"],
    what: "Google's process for proving who pays for the ads: identity documents, business details and sometimes questions about your operations. The page formerly called 'Advertiser verification' is now 'Account' under Admin › Policy.",
    why: "Unverified accounts stop serving ads when the deadline passes, and the verified name appears in the 'About this ad' disclosure.",
    where: [
      { tool: "Google Ads", path: ["Admin", "Policy", "Account"] }
    ],
    howto: [
      "Click Admin in the left navigation, expand Policy and select Account.",
      "Read each listed task and its deadline, then click Start task.",
      "Answer the questions about your business and who pays for the ads.",
      "Upload the requested documents, such as company registration or a government ID, matching the payments profile name.",
      "Submit and watch the account email for follow-up requests."
    ],
    results: { label: "Check verification status", steps: ["The Admin › Policy › Account page shows each task's status: not started, in review, completed or failed.", "Google emails the outcome to account Admins."] },
    tips: [
      "Only an Admin can complete verification tasks.",
      "Missing the deadline pauses all ads; start as soon as the task appears."
    ],
    lessons: ["1.5"]
  },
  {
    id: "policy-manager",
    name: "Fix or appeal disapproved ads in Policy manager",
    cat: "Account, access and policy",
    aka: ["disapproved ads", "limited by policy", "ad appeal", "policy review"],
    what: "Policy manager lists ads and assets that are disapproved or eligible (limited), shows the policy involved, and lets you appeal or resubmit after a fix.",
    why: "A disapproved ad stops serving, and 'limited' ads lose reach. Fixing or appealing quickly restores delivery.",
    where: [
      { tool: "Google Ads", path: ["Tools", "Troubleshooting", "Policy manager"] },
      { tool: "Google Ads", path: ["Campaigns", "Ads", "Status column"] }
    ],
    howto: [
      "Click Tools, then Troubleshooting, then Policy manager.",
      "On the Policy issues tab, read the policy named for each ad and fix the ad text or landing page if needed.",
      "Click Appeal on the affected ad.",
      "Under 'Reason for appealing', choose Dispute decision or Made changes to comply with policy.",
      "Select the ads to include, ideally a batch by ad group or campaign, and click Submit."
    ],
    results: { label: "Track the appeal", steps: ["Open the Appeal history tab in Policy manager to see In progress, Not reviewed and result notes.", "In Campaigns › Ads, the Status column changes to Eligible or Approved once the ad passes review."] },
    tips: [
      "Each ad can be appealed three times; after that you must contact support.",
      "Wait at least 24 hours before sending another appeal for the same ad; if there is no Appeal link, edit and save the ad to trigger a review."
    ],
    lessons: ["1.5"]
  },
  {
    id: "account-suspension-appeal",
    name: "Appeal an account suspension",
    cat: "Account, access and policy",
    aka: ["suspended account", "egregious violation", "circumventing systems", "suspicious payment activity"],
    what: "If Google suspends the whole account, all ads stop and you must fix the cause and submit an appeal through the link in the suspension notice.",
    why: "A well-prepared appeal is the only way to get a suspended account back; repeated weak appeals slow the process.",
    where: [
      { tool: "Google Ads", path: ["Suspension banner (top of page)", "Contact us / Appeal"] },
      { tool: "Google Ads", path: ["Admin", "Policy", "Account"] }
    ],
    howto: [
      "Read the suspension email and the banner in your account to find the exact policy cited.",
      "Fix every issue on the website and in the account, removing anything that breaks the named policy.",
      "Complete any verification task under Admin › Policy › Account, such as payment or identity checks.",
      "Click the link in the banner at the top of Google Ads to open the appeal form.",
      "Explain clearly what you changed and attach evidence, then submit once."
    ],
    results: { label: "Watch for the outcome", steps: ["Google emails the appeal result to account Admins.", "If approved, the banner disappears and ads resume; if rejected, you can appeal again with new fixes."] },
    tips: [
      "You have at least six months from the suspension date to appeal.",
      "Opening new accounts while suspended is treated as circumventing systems and can lead to further suspensions."
    ],
    lessons: ["1.5"]
  },
  {
    id: "auto-apply-recommendations",
    name: "Review recommendations and turn off auto-apply",
    cat: "Account, access and policy",
    aka: ["optimisation score", "optimization score", "auto-applied recommendations", "AAR"],
    what: "The Recommendations page lists Google's suggested changes and your optimisation score; auto-apply lets Google make some of those changes without asking.",
    why: "Some recommendations help, but auto-applied ones can add broad keywords or raise budgets. Switching auto-apply off keeps you in control.",
    where: [
      { tool: "Google Ads", path: ["Campaigns", "Recommendations"] },
      { tool: "Google Ads", path: ["Campaigns", "Recommendations", "Auto-apply", "Manage"] },
      { tool: "Google Ads", path: ["Admin", "Account settings", "Auto-apply"] }
    ],
    howto: [
      "Click Campaigns, then Recommendations, to see the optimisation score and suggestions.",
      "Open each recommendation, click View to read it, then Apply or Dismiss.",
      "Click Auto-apply at the top of the page and open the Manage tab.",
      "Untick every recommendation type you do not want Google to apply, then click Save.",
      "Check the History tab and disable anything already being applied automatically."
    ],
    results: { label: "See what was applied", steps: ["Auto-apply › History lists every change Google made automatically.", "Tools › Change history shows the same changes alongside your own edits."] },
    tips: [
      "Optimisation score measures how many Google suggestions you have acted on, not profit.",
      "Turning off auto-apply does not hide suggestions; you can still apply them manually."
    ],
    lessons: ["4.4", "1.3"]
  },
  {
    id: "account-settings",
    name: "Set account-level settings: auto-tagging, tracking, brand lists, content suitability",
    cat: "Account, access and policy",
    aka: ["auto-tagging", "GCLID", "tracking template", "brand restrictions", "brand safety"],
    what: "Account-wide controls: auto-tagging (adds the GCLID to ad clicks), a tracking template, brand lists used for brand restrictions or exclusions, and content suitability for video and display inventory.",
    why: "Setting these once covers every campaign: clean tracking, the right brand queries, and ads kept off content you do not want.",
    where: [
      { tool: "Google Ads", path: ["Admin", "Account settings"] },
      { tool: "Google Ads", path: ["Tools", "Shared library", "Brand lists"] },
      { tool: "Google Ads", path: ["Tools", "Content suitability"] }
    ],
    howto: [
      "Click Admin, then Account settings, and expand Auto-tagging; tick 'Tag the URL that people click through from my ad' and save.",
      "Expand Tracking on the same page to add an account-level tracking template or final URL suffix.",
      "Click Tools, Shared library, Brand lists, then the plus button to build a list of brands.",
      "Apply the brand list in each Search campaign's brand restrictions, or in Performance Max brand exclusions.",
      "Click Tools, then Content suitability, to choose the inventory type and excluded content for video and display ads."
    ],
    results: { label: "Check the settings work", steps: ["In GA4 Traffic acquisition, Google Ads clicks should show as google / cpc when auto-tagging works.", "For brand restrictions, check the search terms report for brand-related queries."] },
    tips: [
      "A tracking template at campaign, ad group or keyword level overrides the account one.",
      "Over-tight content exclusions cut reach and raise costs; YouTube sponsorship campaigns bypass account-level exclusions."
    ],
    lessons: ["1.3", "4.4"]
  },
  {
    id: "search-console-link",
    name: "Link Search Console and see the paid and organic report",
    cat: "Account, access and policy",
    aka: ["Google Search Console", "Webmaster Tools", "paid and organic report", "paid & organic"],
    what: "Links your verified Search Console property to Google Ads so you can see paid and organic search results for the same queries side by side.",
    why: "Shows where you already rank well organically and where ads fill gaps, so you can cut wasted brand spend or add keywords.",
    where: [
      { tool: "Google Ads", path: ["Tools", "Data manager", "+ Connect product", "Search Console"] },
      { tool: "Google Ads", path: ["Search bar", "Type 'Paid and organic'"] }
    ],
    howto: [
      "Make sure you are an Admin in Google Ads and a verified owner of the site in Search Console.",
      "Click Tools, then Data manager, then + Connect product.",
      "Search for Search Console and select it, then click Link.",
      "Choose or enter the website property and confirm the link.",
      "If the property owner is a different person, they approve the request in Search Console."
    ],
    results: { label: "Open paid and organic data", steps: ["Type 'Paid and organic' in the Google Ads search bar to open the report.", "Compare ad clicks, organic clicks and combined clicks for each query."] },
    tips: [
      "Organic data only starts from the date you link, so link early.",
      "The report covers Search text ads only."
    ],
    lessons: ["2.2"]
  },
  {
    id: "linked-accounts",
    name: "Find all product links in Data manager (Linked accounts)",
    cat: "Account, access and policy",
    aka: ["linked accounts", "product linking", "Google Ads Data Manager", "connect GA4", "connected products"],
    what: "Data manager is the page under Tools where every product link lives: GA4, Merchant Center, Search Console, YouTube, CRMs and data uploads. It replaced the old 'Linked accounts' page under Admin.",
    why: "One place to connect data, check which links are active and fix broken ones that stop conversions or audiences flowing.",
    where: [
      { tool: "Google Ads", path: ["Tools", "Data manager"] },
      { tool: "Google Ads", path: ["Tools", "Data manager", "Connected products"] }
    ],
    howto: [
      "Click Tools, then Data manager.",
      "Click + Connect product and search for the product you need, such as Google Analytics or Merchant Center.",
      "Choose Direct connection if asked, sign in to the other product and pick the account or property.",
      "Approve the link in the other product if it asks.",
      "Use a connection for audiences or conversions under Usage by clicking + Add audience segment or + Add conversion action."
    ],
    results: { label: "Check connections", steps: ["Connected products lists every link and its status.", "Click a connection name or Manage and link to edit or disconnect it."] },
    tips: [
      "Stopping a use case does not remove the link; disconnect it separately from Connected products.",
      "Older guides say 'Tools and settings › Setup › Linked accounts'; that path no longer exists."
    ],
    lessons: ["2.2"]
  },
  {
    id: "google-ads-app",
    name: "Use the Google Ads mobile app",
    cat: "Account, access and policy",
    aka: ["Google Ads app", "mobile app", "iOS app", "Android app"],
    what: "Google's free app for iPhone and Android that shows key metrics and lets you pause or enable campaigns, change budgets and bids, review recommendations and get alerts.",
    why: "You can react to problems, such as a disapproved ad or a budget running out, away from your desk.",
    where: [
      { tool: "Google Ads app", path: ["Campaigns", "Select campaign", "Edit budget or status"] },
      { tool: "Google Ads app", path: ["More", "Settings", "Notifications"] }
    ],
    howto: [
      "Install the Google Ads app from the App Store or Google Play and sign in with your Google Ads email.",
      "Choose the account; manager account users can switch between client accounts.",
      "Open a campaign to see its metrics, then pause or enable it, or change the daily budget.",
      "Open Recommendations to review the optimisation score and apply or dismiss suggestions.",
      "Tap More, then Settings, and toggle on the notification categories you want."
    ],
    results: { label: "Get alerts on your phone", steps: ["Push notifications cover performance changes, budget issues, disapproved ads and recommendations.", "Tap a notification to open the related campaign or recommendation."] },
    tips: [
      "The app is for quick checks and edits; build campaigns and do detailed analysis on the web.",
      "Budget changes made in the app take effect straight away, so double-check the amount."
    ],
    lessons: ["1.6"]
  },
  {
    id: "support-contact",
    name: "Contact Google Ads support",
    cat: "Account, access and policy",
    aka: ["Google Ads help", "customer support", "Google rep", "Google Ads Expert", "chat support"],
    what: "Ways to get help: the Help panel inside Google Ads with a Contact us option (chat, email or call where offered), the Help Centre forms, and free calls with a Google Ads Expert for new or growing advertisers.",
    why: "Billing, suspension and tracking problems are often faster to solve with Google staff, and a named rep can help larger accounts.",
    where: [
      { tool: "Google Ads", path: ["Help (question mark icon)", "Contact us"] },
      { tool: "Google Ads", path: ["support.google.com/google-ads", "Contact us"] }
    ],
    howto: [
      "Click the Help (question mark) icon at the top of Google Ads.",
      "Describe the problem in the search box and read the suggested articles first.",
      "Scroll to 'Need more help?' and click Contact us.",
      "Pick the topic closest to your problem, then choose chat, email or call if offered.",
      "Have your 10-digit customer ID and a clear description of the issue ready."
    ],
    results: { label: "Follow up on cases", steps: ["Keep the case ID from the support email and quote it in every reply.", "Answers to forms arrive by email to the address on the account."] },
    tips: [
      "Only use contact details from Google's own Help Centre; scammers pose as Google support.",
      "Policy suspensions are handled through the appeal form, not general chat."
    ],
    lessons: ["10.4"]
  },
  {
    id: "healthcare-policy",
    name: "Advertise healthcare and medicines within policy",
    cat: "Account, access and policy",
    aka: ["healthcare certification", "online pharmacy", "telemedicine ads", "health personalised advertising", "LegitScript"],
    what: "Google restricts ads for prescription drugs, online pharmacies, telemedicine and other health services, and limits audience targeting for health topics under the personalised advertising policy.",
    why: "Knowing the rules before launch avoids disapprovals and suspensions, and tells you when you need certification first.",
    where: [
      { tool: "Google Ads", path: ["Tools", "Troubleshooting", "Policy manager"] },
      { tool: "Google Ads", path: ["support.google.com/adspolicy", "Healthcare and medicines"] }
    ],
    howto: [
      "Read Google's Healthcare and medicines policy for each country you target, as rules differ by location.",
      "Check whether your business needs certification, such as for online pharmacies or prescription drug services.",
      "Get any third-party accreditation first, for example LegitScript for online pharmacies.",
      "Apply through the healthcare certification form linked from the policy page, using your customer ID.",
      "Avoid Customer Match, your own data segments and remarketing for campaigns about sensitive health conditions."
    ],
    results: { label: "Check ad and policy status", steps: ["Policy manager shows any health-related disapprovals or 'limited' statuses.", "Certification decisions arrive by email; approved accounts can then serve the restricted ads."] },
    tips: [
      "Ads about personal health conditions cannot use advertiser-curated audiences; Google's predefined audiences are still allowed.",
      "Prescription drug terms are restricted in ads, keywords and landing pages without certification."
    ],
    lessons: ["1.5", "14.2"]
  }
]);
