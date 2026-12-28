/* Google Ads feature guides, part 6: Reporting, testing and automation. Checked December 2026. */
window.FEATURES = (window.FEATURES || []).concat([
  {
    id: "ui-navigation",
    name: "Find your way around Google Ads",
    cat: "Reporting, testing and automation",
    aka: ["navigation", "left menu", "page menu", "account switcher", "date range"],
    what: "The Google Ads web interface uses a left-hand menu with sections such as Create, Campaigns, Goals, Tools, Billing and Admin; each section opens a page menu of its own.",
    why: "Knowing the layout and the search bar lets you reach any report or setting in a few clicks instead of hunting through menus.",
    where: [
      { tool: "Google Ads", path: ["Left menu", "Campaigns", "Overview"] },
      { tool: "Google Ads", path: ["Search bar (top of page)", "Type the page name"] },
      { tool: "Google Ads", path: ["Account name (top bar)", "Choose another account"] }
    ],
    howto: [
      "Click a section icon in the left menu (Campaigns, Goals, Tools, Billing, Admin) to open its page menu.",
      "Type a page name such as 'Search terms' or 'Change history' into the search bar at the top to jump straight to it.",
      "Click the account name in the top bar to switch between accounts you can access, including those under a manager account.",
      "Set the date range in the top right; it applies to every table and chart you open next.",
      "Use the campaign and ad group selector at the top of the page to narrow a page to one campaign or ad group.",
      "Click the left menu's collapse arrow on small screens if the page menu is hidden."
    ],
    results: { label: "Confirm what you are viewing", steps: ["Check the breadcrumb above the table: it shows whether you are at account, campaign or ad group level.", "Check the date range in the top right before reading any numbers."] },
    tips: ["If a help article gives an old path, use the search bar: page names stay the same even when menus move.", "The view filter (for example 'All enabled campaigns') hides paused and removed items until you change it."],
    lessons: ["1.6"]
  },
  {
    id: "columns-segments",
    name: "Modify columns and add segments",
    cat: "Reporting, testing and automation",
    aka: ["custom columns", "column sets", "segment by device", "segment by time", "conversion action segment"],
    what: "Every statistics table lets you choose which metric columns appear and split rows by segments such as device, time, network or conversion action.",
    why: "The right columns and segments show where money and conversions really come from, so you spot weak devices, hours or networks quickly.",
    where: [
      { tool: "Google Ads", path: ["Campaigns", "Campaigns", "Columns icon", "Modify columns"] },
      { tool: "Google Ads", path: ["Campaigns", "Campaigns", "Segment icon", "Choose a segment"] }
    ],
    howto: [
      "Open any table, for example Campaigns › Campaigns, or Campaigns › Audiences, keywords and content › Search keywords.",
      "Click the Columns icon above the table, then click Modify columns.",
      "Tick the metrics you need (Conversions, Cost / conv., Conv. value, Search impr. share) and drag them into order.",
      "Tick 'Save your column set', enter a name, then click Save and apply so you can reuse it later.",
      "Click the Segment icon and choose a segment such as Device, Time › Day of the week, Network or Conversions › Conversion action.",
      "Click the Segment icon again and choose None to remove the split."
    ],
    results: { label: "Read the segmented table", steps: ["Each row expands into sub-rows for the segment you chose, with totals kept on the main row.", "Your saved column set appears in the Columns drop-down on that page."] },
    tips: ["Some segments (such as conversion action) only work with conversion columns; cost columns show blank.", "Custom columns let you build your own formulas, such as profit after cost."],
    lessons: ["1.6", "8.4"]
  },
  {
    id: "report-editor",
    name: "Build a custom report in Report editor",
    cat: "Reporting, testing and automation",
    aka: ["custom reports", "dashboards", "pivot table", "Reports page"],
    what: "Report editor is a drag-and-drop tool for building tables and charts from any metrics and dimensions; dashboards combine several saved reports on one page.",
    why: "You get a client-ready view (for example cost and conversions by campaign by month) without exporting to a spreadsheet.",
    where: [
      { tool: "Google Ads", path: ["Campaigns", "Insights and reports", "Report editor"] },
      { tool: "Google Ads", path: ["Campaigns", "Insights and reports", "Dashboards"] }
    ],
    howto: [
      "Go to Campaigns › Insights and reports › Report editor, or type 'Report editor' in the search bar.",
      "Click + Custom, or pick a ready-made report from the Template gallery.",
      "Drag dimensions (Campaign, Month, Device) and metrics (Cost, Conversions, Conv. value) from the left panel into the table.",
      "Click the chart icon to switch between table, line, bar, pie or scatter views.",
      "Add filters and set the date range, then click Save as and name the report.",
      "Go to Dashboards, click + Dashboard, then add your saved reports, scorecards and notes."
    ],
    results: { label: "Find your saved reports", steps: ["Saved reports are listed on the Report editor page under your reports, with owner and last-modified date.", "Open a dashboard to see all its reports refresh for the date range you choose."] },
    tips: ["Some metrics cannot be combined with some dimensions; Report editor greys them out.", "Share reports with other account users from the report's sharing option; they need account access to see them."],
    lessons: ["8.2"]
  },
  {
    id: "scheduled-reports",
    name: "Schedule, download and email reports",
    cat: "Reporting, testing and automation",
    aka: ["scheduled reports", "email reports", "download report", "export to CSV"],
    what: "Any statistics table or saved Report editor report can be downloaded once or scheduled to arrive by email daily, weekly or monthly.",
    why: "Clients and managers get regular numbers without you logging in, and you keep a dated record of performance.",
    where: [
      { tool: "Google Ads", path: ["Campaigns", "Campaigns", "Download icon", "Schedule"] },
      { tool: "Google Ads", path: ["Campaigns", "Insights and reports", "Report editor", "Open report", "Schedule (clock icon)"] }
    ],
    howto: [
      "Open the table or saved report you want, with the columns, segments and filters already set.",
      "Click the Download icon above the table and choose a format (CSV, Excel, PDF, Google Sheets) for a one-off file.",
      "Click Download › Schedule instead to set up a repeat email.",
      "Choose the frequency (daily, weekly, monthly), the format and the account users who should receive it.",
      "Click Save; in Report editor use the clock icon on the report to do the same.",
      "Edit an existing schedule from the clock icon, then the pencil icon."
    ],
    results: { label: "Check the schedule is running", steps: ["The report arrives in recipients' inboxes at the chosen frequency.", "Scheduled reports are listed with their frequency on the Report editor page."] },
    tips: ["Recipients must be users on the account; to send outside the account, schedule to Google Sheets and share the sheet.", "Use a relative date range such as 'Last 7 days', otherwise every email repeats the same fixed dates."],
    lessons: ["8.2", "12.5"]
  },
  {
    id: "change-history",
    name: "See who changed what in Change history",
    cat: "Reporting, testing and automation",
    aka: ["account history", "change log", "undo changes"],
    what: "Change history lists every edit made to the account, campaigns, ad groups, ads and keywords over the last two years, with the user, tool and time.",
    why: "When results drop, it is the fastest way to check whether a budget, bid, keyword or setting change caused it, and to undo it.",
    where: [
      { tool: "Google Ads", path: ["Campaigns", "Change history"] },
      { tool: "Google Ads", path: ["Search bar (top of page)", "Type 'Change history'"] }
    ],
    howto: [
      "Go to Campaigns › Change history, or type 'Change history' in the search bar.",
      "Set the date range to cover the period before results changed.",
      "Use the filter to narrow by user, change type (budget, bid, status, keyword) or campaign.",
      "Read the chart at the top: markers show changes against clicks, cost or conversions.",
      "Tick a change you made by mistake and click Undo, where the option is offered."
    ],
    results: { label: "Read the change list", steps: ["Each row shows date and time, user, campaign, ad group and the before and after values.", "Changes made by automated rules, scripts, recommendations or Google Ads Editor are labelled by tool."] },
    tips: ["Not every change can be undone; complex or older changes need re-doing by hand.", "Automatically applied recommendations also appear here, so check them when something changes unexpectedly."],
    lessons: ["8.4", "4.8"]
  },
  {
    id: "insights-page",
    name: "Use the Insights page",
    cat: "Reporting, testing and automation",
    aka: ["performance explanations", "search trends", "search terms insights", "Insights tab"],
    what: "The Insights page shows automated findings for your account: significant performance changes and their likely causes, search trends, search terms insights, audience and asset insights.",
    why: "It points to why results moved and where demand is rising, saving hours of manual digging.",
    where: [
      { tool: "Google Ads", path: ["Campaigns", "Insights and reports", "Insights"] },
      { tool: "Google Ads", path: ["Search bar (top of page)", "Type 'Insights'"] }
    ],
    howto: [
      "Go to Campaigns › Insights and reports › Insights, at account level or after selecting one campaign.",
      "Choose Last 7 days or Last 28 days from the drop-down in the top right.",
      "Read the performance change cards, which name the campaigns affected and the main drivers.",
      "Scroll to Search terms insights to see search categories grouped by theme, including terms hidden from the search terms report.",
      "Open the search trends cards to see rising searches in your market and add relevant keywords."
    ],
    results: { label: "Act on an insight", steps: ["Click a card to expand the detail behind it, such as the change in auctions or competitors.", "Follow the linked action (add keywords, adjust a target) and track the effect in the campaign table."] },
    tips: ["Explanations need enough data; small accounts may see few or no cards.", "Target pacing insights appear only for Target CPA or Target ROAS strategies."],
    lessons: ["8.4", "14.2"]
  },
  {
    id: "looker-studio",
    name: "Connect Google Ads to Looker Studio",
    cat: "Reporting, testing and automation",
    aka: ["Data Studio", "Google Data Studio", "client dashboard"],
    what: "Looker Studio (formerly Google Data Studio) is Google's free dashboard tool; its Google Ads connector pulls live account data into reports.",
    why: "You can combine Google Ads with GA4 and other sources in one branded dashboard that clients open in a browser.",
    where: [
      { tool: "Looker Studio", path: ["Create", "Data source", "Google Ads"] },
      { tool: "Looker Studio", path: ["Create", "Report", "Add data", "Google Ads"] }
    ],
    howto: [
      "Sign in to Looker Studio with the Google account that has access to your Google Ads account.",
      "Click Create › Data source and choose the Google Ads connector.",
      "Click Authorise to let Looker Studio read your Google Ads data.",
      "Choose All accounts and pick one account, or Manager accounts and tick up to 50 sub-accounts.",
      "Click Connect, check the field list, then click Create report.",
      "Add charts and scorecards, set a date range control, and share the report with view access."
    ],
    results: { label: "Check the data matches", steps: ["Compare cost, clicks and conversions for one date range with the same range in Google Ads.", "If an account is missing from the picker, check you are signed in with the right Google account."] },
    tips: ["Campaigns or ad groups with zero impressions do not appear in the data source.", "Mixed-currency manager data converts to the top manager account's currency."],
    lessons: ["8.2"]
  },
  {
    id: "experiments",
    name: "Run a custom experiment or ad variation",
    cat: "Reporting, testing and automation",
    aka: ["drafts and experiments", "A/B test", "campaign experiment", "ad variations"],
    what: "Experiments split a campaign's traffic between the original and a trial version so you can test a change, such as a bid strategy or landing page, before applying it.",
    why: "You get a fair test with a control group instead of before-and-after guessing, and can apply the winner in one click.",
    where: [
      { tool: "Google Ads", path: ["Campaigns", "Experiments", "All experiments", "+ (plus button)", "Custom experiment"] },
      { tool: "Google Ads", path: ["Campaigns", "Experiments", "Ad variations"] }
    ],
    howto: [
      "Go to Campaigns › Experiments and click the + button above the All experiments table.",
      "Choose Custom experiment (Search, Demand Gen, video and some Display campaigns are supported).",
      "Enter a name, choose the base campaign and add a suffix for the trial campaign.",
      "Make the one change you want to test in the trial campaign.",
      "Set the traffic split (usually 50%), start and end dates, then click Schedule.",
      "Use Ad variations instead to test a text change, such as a new headline, across many ads."
    ],
    results: { label: "Read the experiment results", steps: ["Open the experiment from All experiments to see each metric for trial against base, with a confidence indicator.", "A blue star or significance note shows a statistically clear difference.", "Click Apply to move the change into the original campaign, or end the experiment."] },
    tips: ["Run at least 2 to 4 weeks, longer if conversions are few or Smart Bidding is learning.", "Only one experiment can run on a campaign at a time; up to five can be scheduled."],
    lessons: ["13.1"]
  },
  {
    id: "conversion-lift",
    name: "Set up a Conversion Lift or Brand Lift study",
    cat: "Reporting, testing and automation",
    aka: ["lift measurement", "incrementality test", "Brand Lift", "Search Lift"],
    what: "Lift studies hold back a control group from your ads and compare it with people who saw them, to measure extra conversions (Conversion Lift) or extra awareness and consideration (Brand Lift).",
    why: "They show what your ads truly caused, not just what was attributed to them.",
    where: [
      { tool: "Google Ads", path: ["Search bar (top of page)", "Type 'Lift measurement'"] }
    ],
    howto: [
      "Type 'Lift measurement' in the search bar at the top of Google Ads to open the Lift measurement page.",
      "Click + and choose the study type offered to your account: Conversion Lift (users or geography) or Brand Lift.",
      "Select the product or brand, then the eligible campaigns to include.",
      "For Conversion Lift, choose a compatible conversion action; for Brand Lift, choose survey questions.",
      "Check the eligibility indicator shows the budget minimum is met, then save and keep campaigns running for the study period."
    ],
    results: { label: "Read the lift report", steps: ["Open the study on the Lift measurement page to see status, absolute lift, relative lift and certainty.", "Add the lift columns to the Campaigns table to see results next to other metrics."] },
    tips: ["Conversion Lift is not available to every account and typically needs substantial spend (around 5,000 USD) and enough conversions in both groups.", "Brand Lift minimums vary by country and drop if you ask fewer questions.", "A campaign can be in only one lift study at a time; run Conversion Lift for at least 14 days."],
    lessons: ["13.2"]
  },
  {
    id: "scripts",
    name: "Add a Google Ads script",
    cat: "Reporting, testing and automation",
    aka: ["AdWords scripts", "automation scripts", "JavaScript scripts"],
    what: "Google Ads scripts are short JavaScript programs that run inside your account to check performance, send alerts or make changes on a schedule.",
    why: "They watch the account for you, for example flagging broken links, overspend or zero-conversion keywords, without paid tools.",
    where: [
      { tool: "Google Ads", path: ["Tools", "Bulk actions", "Scripts"] }
    ],
    howto: [
      "Go to Tools › Bulk actions › Scripts and click the + button, then New script.",
      "Name the script and paste the code into the editor.",
      "Click Authorise and approve access with your Google account when prompted.",
      "Click Preview to run without making changes, then read the Changes and Logs tabs.",
      "Click Run once the preview looks right, or save and close.",
      "Set the Frequency on the Scripts page to hourly, daily, weekly or monthly."
    ],
    results: { label: "Check script history and logs", steps: ["Open Tools › Bulk actions › Scripts and view the script history for each run's status.", "Click the link in the Changes or Logs column to see what the script did or printed."] },
    tips: ["Scripts time out after 30 minutes (60 for some manager account scripts), so split large jobs.", "Each script must be authorised once, and again if the authorising user loses access."],
    lessons: ["11.2"]
  },
  {
    id: "automated-rules",
    name: "Create automated rules",
    cat: "Reporting, testing and automation",
    aka: ["rules", "scheduled changes", "auto-pause"],
    what: "Automated rules change campaigns, ad groups, keywords or ads on a schedule when conditions are met, such as pausing a keyword after a spend threshold with no conversions.",
    why: "They handle routine changes and alerts without code, such as pausing ads at night or emailing you when spend spikes.",
    where: [
      { tool: "Google Ads", path: ["Tools", "Bulk actions", "Rules", "+ (plus button)"] }
    ],
    howto: [
      "Go to Tools › Bulk actions › Rules and click the + button.",
      "Choose the rule type, such as Campaign rules or Keyword rules, and the action (pause, enable, change budget, send email).",
      "Pick which items the rule applies to.",
      "Add conditions, for example Cost greater than 5,000 and Conversions less than 1.",
      "Set the frequency, time and the data range the rule should look at.",
      "Name the rule, choose email notification settings, then click Save rule."
    ],
    results: { label: "Check rule history", steps: ["Open Tools › Bulk actions › Rules and look at the Rule history table for each run.", "Click a run to see exactly which items changed; changes also appear in Change history."] },
    tips: ["Rules check data on a schedule, not in real time, so they react hours late.", "Rules that change budgets or bids can fight Smart Bidding; prefer alerts there."],
    lessons: ["11.2", "10.2"]
  },
  {
    id: "ads-editor",
    name: "Use Google Ads Editor for bulk changes",
    cat: "Reporting, testing and automation",
    aka: ["AdWords Editor", "Editor", "offline editing"],
    what: "Google Ads Editor is a free desktop app for Windows and Mac that downloads your accounts, lets you edit offline in bulk, then posts the changes back.",
    why: "Large builds and edits, such as copying campaigns or changing hundreds of ads, take minutes instead of hours.",
    where: [
      { tool: "Google Ads Editor", path: ["Account manager", "Add", "Sign in", "Select accounts", "Open"] },
      { tool: "Google Ads Editor", path: ["Toolbar", "Get recent changes"] },
      { tool: "Google Ads Editor", path: ["Toolbar", "Post"] }
    ],
    howto: [
      "Download and install Google Ads Editor from Google's Ads Editor page.",
      "Open the Account manager, click Add, sign in with your Google account and choose the accounts to download.",
      "Click Get recent changes before every editing session so you work on the latest version.",
      "Make edits in the tree and tables, or use Make multiple changes to paste rows from a spreadsheet.",
      "Click Check changes to find errors and policy warnings.",
      "Click Post, choose the campaigns to post, then confirm."
    ],
    results: { label: "Confirm changes went live", steps: ["Read the post summary: it lists successful and failed changes.", "Check Change history in Google Ads; Editor changes are labelled with the Editor tool."] },
    tips: ["If you skip a campaign with unposted changes when getting recent changes, those changes are lost.", "Keep Editor updated; old versions stop posting and miss new campaign types."],
    lessons: ["10.1", "4.6"]
  },
  {
    id: "api-access",
    name: "Get Google Ads API access",
    cat: "Reporting, testing and automation",
    aka: ["developer token", "API Center", "OAuth client", "Google Ads API Overview"],
    what: "The Google Ads API lets software read and change accounts. Since September 2026 access is managed in Google Cloud Console; developer tokens were sunset and API Center no longer handles sign-ups.",
    why: "Tools, CRMs and in-house systems can report and make changes at scale beyond what scripts allow.",
    where: [
      { tool: "Google Cloud", path: ["Cloud Console", "Google Ads API", "Overview", "Apply for access"] },
      { tool: "Google Cloud", path: ["Cloud Console", "APIs and services", "Credentials", "Create OAuth client"] },
      { tool: "Google Ads", path: ["Admin", "API Center"] }
    ],
    howto: [
      "Create or choose a Google Cloud project in Cloud Console and enable the Google Ads API.",
      "Open the Google Ads API Overview page in Cloud Console.",
      "Complete brand verification for the project, which is required for Basic and Standard access.",
      "Click Apply for access to request Basic access; review is automated after verification.",
      "Create OAuth credentials in APIs and services › Credentials and set up the consent screen.",
      "Use an updated client library, which no longer needs a developer token."
    ],
    results: { label: "Check your access level", steps: ["The Google Ads API Overview page shows the project's current access level.", "Test-access projects calling live accounts return CLOUD_PROJECT_NOT_APPROVED_FOR_PRODUCTION in v25 and later."] },
    tips: ["Older tutorials that start in Admin › API Center describe the retired process.", "For a few reports or alerts, scripts or Looker Studio are cheaper than building on the API."],
    lessons: ["11.3"]
  },
  {
    id: "labels",
    name: "Create and use labels",
    cat: "Reporting, testing and automation",
    aka: ["tags", "label filter", "group campaigns"],
    what: "Labels are custom tags you attach to campaigns, ad groups, ads or keywords, then use to filter tables and build reports.",
    why: "You can group items across campaigns, such as 'Brand', 'Eid promo' or 'Client A', and report on them together.",
    where: [
      { tool: "Google Ads", path: ["Campaigns", "Campaigns", "Tick rows", "Label", "Create new"] },
      { tool: "Google Ads", path: ["Campaigns", "Campaigns", "Filter icon", "Label"] }
    ],
    howto: [
      "Open a table such as Campaigns, Ad groups, Ads or Search keywords.",
      "Tick the rows you want to tag, then click Label in the blue bar that appears.",
      "Tick an existing label or click Create new, enter a name and colour, then click Apply.",
      "Click the filter icon, choose Label, pick the labels and click Apply to show only those items.",
      "Save the filter, or add Label as a dimension in Report editor to report by group."
    ],
    results: { label: "See labels in tables", steps: ["Add the Labels column to show which labels each row has.", "In Report editor, add the label dimension to total cost and conversions by label."] },
    tips: ["Manager accounts can apply their own labels to client accounts and campaigns.", "Automated rules and scripts can select items by label, which keeps automation tidy."],
    lessons: ["10.1", "8.2"]
  },
  {
    id: "bulk-uploads",
    name: "Make bulk uploads and bulk edits",
    cat: "Reporting, testing and automation",
    aka: ["bulk actions", "spreadsheet upload", "bulk edit", "uploads"],
    what: "Bulk uploads let you create or change many items at once by uploading a spreadsheet, or by downloading a table, editing it and uploading it back.",
    why: "Hundreds of keyword, bid or ad changes can be made in one file without installing Google Ads Editor.",
    where: [
      { tool: "Google Ads", path: ["Tools", "Bulk actions", "Uploads", "+ (plus button)"] }
    ],
    howto: [
      "Download the table you want to change (Download icon above the table), or open Tools › Bulk actions › Uploads › + › View templates for a blank template.",
      "Edit the file in Excel or Google Sheets, keeping the column headers unchanged.",
      "Enter 'Remove' in the Status column for rows you want to delete.",
      "Go to Tools › Bulk actions › Uploads, click + and choose your file.",
      "Click Preview to check for errors before anything changes.",
      "Click Apply to make the changes, or schedule the upload."
    ],
    results: { label: "Check the upload result", steps: ["The Uploads page shows each upload's status with counts of successful and failed rows.", "Download the results file to see the error message for each failed row."] },
    tips: ["Uploads time out after two hours of processing; split very large files.", "Portfolio bid strategies cannot be created or edited by bulk upload."],
    lessons: ["10.1"]
  },
  {
    id: "invalid-clicks",
    name: "Check invalid clicks and report click fraud",
    cat: "Reporting, testing and automation",
    aka: ["click fraud", "fake clicks", "invalid traffic", "IP exclusion", "invalid activity credit"],
    what: "Google filters invalid clicks automatically and does not charge for them; you can see how many were filtered, review credits and ask for an investigation into clicks you think were missed.",
    why: "You can confirm you are not paying for fake traffic and block known bad IP addresses.",
    where: [
      { tool: "Google Ads", path: ["Campaigns", "Campaigns", "Columns icon", "Modify columns", "Invalid clicks"] },
      { tool: "Google Ads", path: ["Campaigns", "Insights and reports", "Report editor", "Template gallery"] },
      { tool: "Google Ads", path: ["Campaigns", "Settings", "Additional settings", "IP exclusions"] }
    ],
    howto: [
      "Add the Invalid clicks and Invalid click rate columns to the Campaigns table through Columns › Modify columns.",
      "Open Report editor › Template gallery and choose the Invalid Activity Credit report for Search and Performance Max.",
      "Exclude suspicious IP addresses in a campaign's settings under IP exclusions, or at account level if offered.",
      "Gather your 10-digit customer ID, dates and server logs if you suspect unfiltered invalid clicks.",
      "Submit an investigation request through Google's invalid click (click quality) form in Google Ads Help."
    ],
    results: { label: "See filtered clicks and credits", steps: ["The Invalid clicks column shows clicks filtered out and not charged.", "Credits for invalid activity appear in Billing under Adjustments and in the Invalid Activity Credit report."] },
    tips: ["Investigations can cover only the last 60 days of traffic.", "Up to 500 IP exclusions per campaign; many users share rotating IPs, so repeat clicks from one IP are not always fraud."],
    lessons: ["8.5"]
  },
  {
    id: "notifications-alerts",
    name: "Manage notifications and email alerts",
    cat: "Reporting, testing and automation",
    aka: ["bell icon", "alerts", "email preferences", "account notifications"],
    what: "Google Ads shows account alerts (disapproved ads, billing problems, policy issues) under the bell icon at the top of the page and can email them to each user.",
    why: "You hear about disapprovals, payment failures and stopped campaigns quickly, before they cost you days of traffic.",
    where: [
      { tool: "Google Ads", path: ["Top bar", "Notifications (bell icon)"] },
      { tool: "Google Ads", path: ["Admin", "Notifications"] }
    ],
    howto: [
      "Click the bell icon at the top of Google Ads to see current notifications, with the most urgent first.",
      "Click a notification to open the page where you can fix the issue.",
      "Go to Admin › Notifications to set your email preferences.",
      "Choose a setting for each notification topic in the Email settings column, such as all notifications or critical only.",
      "Save, and ask each account user to set their own preferences."
    ],
    results: { label: "Confirm alerts reach you", steps: ["Check the bell icon after logging in; a mark on it means unread notifications.", "Check your inbox for emails from Google Ads for the topics you opted into."] },
    tips: ["Critical alerts, such as billing and policy problems, are always emailed.", "Email preferences can only be changed on desktop, not in the mobile app."],
    lessons: ["8.4", "1.6"]
  }
]);
