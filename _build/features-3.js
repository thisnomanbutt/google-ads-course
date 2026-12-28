/* Google Ads feature guides, part 3: Bidding, budgets and audiences. Checked December 2026. */
window.FEATURES = (window.FEATURES || []).concat([
  {
    id: "bid-strategy-change",
    name: "Choose or change a bid strategy",
    cat: "Bidding, budgets and audiences",
    aka: ["Smart Bidding", "target CPA", "target ROAS", "manual CPC", "change bidding"],
    what: "The bid strategy tells Google how to set bids in each auction: Maximise conversions or Maximise conversion value (with optional target CPA or target ROAS), Maximise clicks, Target impression share (Search only) or Manual CPC.",
    why: "Matching the strategy to your goal and data volume decides whether Google buys sales, cheap clicks or visibility with your money.",
    where: [
      { tool: "Google Ads", path: ["Campaigns", "Campaigns", "Select a campaign", "Settings", "Bidding", "Change bid strategy"] },
      { tool: "Google Ads", path: ["Campaigns", "Campaigns", "Tick campaigns", "Edit", "Change bid strategy"] },
      { tool: "Google Ads Editor", path: ["Campaigns", "Select campaign", "Bid strategy type"] }
    ],
    howto: [
      "Open the campaign, go to Settings and expand Bidding.",
      "Click Change bid strategy.",
      "Pick what to focus on: Conversions, Conversion value, Clicks or Impression share.",
      "Tick 'Set a target cost per action' or 'Set a target return on ad spend' if you want Maximise conversions or value to aim for a target.",
      "For Manual CPC, decide whether to keep Enhanced CPC on (where still offered) and set ad group or keyword bids.",
      "Click Save, then leave the campaign alone while it learns."
    ],
    results: {
      label: "Check the strategy took effect",
      steps: [
        "Add the 'Bid strategy type' column to the Campaigns table to see the strategy in use.",
        "Check the Status column: 'Eligible (Learning)' appears for about one to two weeks after a change.",
        "Open Change history (search 'Change history' in the top bar) to see when and who changed it."
      ]
    },
    tips: [
      "Target CPA and Target ROAS are no longer separate choices in most campaigns; they are optional targets inside Maximise conversions and Maximise conversion value.",
      "Conversion-based strategies need reliable conversion tracking; with fewer than about 15–30 conversions a month, results swing a lot.",
      "Avoid big target changes (more than about 15–20%) at once; each one restarts learning."
    ],
    lessons: ["5.1", "5.3"]
  },
  {
    id: "bid-strategy-status",
    name: "See bid strategy status and the bid strategy report",
    cat: "Bidding, budgets and audiences",
    aka: ["learning phase", "limited by budget", "bid strategy report", "Eligible (Learning)"],
    what: "Every automated bid strategy shows a status such as Learning, Limited or Misconfigured, and has a bid strategy report showing targets, actual results and top signals.",
    why: "The status tells you whether to wait, fix a setting or raise a budget, instead of guessing why results changed.",
    where: [
      { tool: "Google Ads", path: ["Tools", "Budgets and bidding", "Bid strategies"] },
      { tool: "Google Ads", path: ["Campaigns", "Campaigns", "Bid strategy type column", "Click the strategy name"] }
    ],
    howto: [
      "Go to Tools, then Budgets and bidding, then Bid strategies.",
      "Read the Status column for each strategy.",
      "Hover over the status to see the reason, such as a composition change, a setting change, a budget limit or a bid limit.",
      "Click the link in the 'Bid strategy type' column to open the bid strategy report.",
      "Review the chart of targets versus actual CPA or ROAS, and the top signals and conversion delay sections."
    ],
    results: {
      label: "Read the bid strategy report",
      steps: [
        "A standard strategy opens a campaign-level report; a portfolio strategy opens one report for the whole portfolio.",
        "Use the chart to compare target CPA or ROAS with actual results over time.",
        "Check 'Limited' reasons: budget, bid limits, inventory (low search volume) or a target that is too strict."
      ]
    },
    tips: [
      "Learning normally lasts about 7 days, longer with slow conversions or long conversion delays; don't judge results during it.",
      "Recent days look worse than they are because conversions are still arriving; check the conversion delay note in the report."
    ],
    lessons: ["5.2", "11.1"]
  },
  {
    id: "portfolio-bid-strategy",
    name: "Create a portfolio bid strategy",
    cat: "Bidding, budgets and audiences",
    aka: ["shared bid strategy", "flexible bid strategy", "cross-account bid strategy"],
    what: "A portfolio bid strategy is one automated bid strategy (for example Target CPA or Maximise conversion value) shared by several campaigns, with one target across all of them.",
    why: "Pooling conversion data from several small campaigns gives Smart Bidding more to learn from and lets it move spend to whichever campaign hits the target.",
    where: [
      { tool: "Google Ads", path: ["Tools", "Budgets and bidding", "Bid strategies", "+"] },
      { tool: "Google Ads", path: ["Campaigns", "Campaigns", "Tick campaigns", "Edit", "Change bid strategy"] },
      { tool: "Google Ads Editor", path: ["Shared library", "Bid strategies"] }
    ],
    howto: [
      "Go to Tools, then Budgets and bidding, then Bid strategies.",
      "Click the plus button and choose the strategy type.",
      "Enter a name that says what the portfolio is for.",
      "Select the campaigns to include.",
      "Set the target (CPA or ROAS) and optional bid limits, then click Save.",
      "Or tick campaigns in the Campaigns table, click Edit, choose Change bid strategy and select 'Create new portfolio strategy'."
    ],
    results: {
      label: "Check portfolio performance",
      steps: [
        "Return to Bid strategies; the table shows status and performance for the whole portfolio.",
        "Click the strategy name to open its bid strategy report and see target versus actual results."
      ]
    },
    tips: [
      "Portfolio strategies aren't available for Performance Max campaigns.",
      "Only group campaigns with similar goals and conversion values; one target for very different products hides losers.",
      "Cross-account portfolios are created in a manager account and all campaigns must use the same currency."
    ],
    lessons: ["9.1"]
  },
  {
    id: "shared-budget",
    name: "Create a shared budget",
    cat: "Bidding, budgets and audiences",
    aka: ["shared budgets", "budget across campaigns"],
    what: "A shared budget is one average daily budget that several campaigns draw from, instead of each campaign having its own.",
    why: "Money moves automatically to whichever campaign has the searches that day, so you don't strand budget in quiet campaigns while others are limited.",
    where: [
      { tool: "Google Ads", path: ["Tools", "Budgets and bidding", "Shared budgets", "+"] },
      { tool: "Google Ads Editor", path: ["Shared library", "Shared budgets", "Add shared budget"] }
    ],
    howto: [
      "Go to Tools, then Budgets and bidding, then Shared budgets.",
      "Click the plus button.",
      "Enter a name and the daily budget amount.",
      "Select the campaigns to add (optional at this stage).",
      "Click Save.",
      "To add a campaign later, open its Settings, expand Budget and choose the shared budget."
    ],
    results: {
      label: "See how the budget is used",
      steps: [
        "On Shared budgets, check the status and spend for each shared budget.",
        "Hover over the amount in the 'Daily budget' column and click 'View budget report' to see daily spend against the limit."
      ]
    },
    tips: [
      "Google recommends pairing shared budgets with a portfolio bid strategy; a cheap broad campaign can otherwise eat the whole budget.",
      "Campaign total budgets can't be shared."
    ],
    lessons: ["9.1"]
  },
  {
    id: "campaign-total-budget",
    name: "Set a campaign total budget and read the budget report",
    cat: "Bidding, budgets and audiences",
    aka: ["total budget", "fixed budget", "average daily budget", "budget pacing", "budget report"],
    what: "Campaigns use either an average daily budget or, for a fixed period, a campaign total budget (Search, Shopping, Performance Max, Demand Gen and YouTube). The budget report shows how a daily budget is spending.",
    why: "A total budget fits promotions with a fixed spend; the budget report shows overspend days, budget changes and whether you will hit the monthly limit.",
    where: [
      { tool: "Google Ads", path: ["Create", "Campaign", "Budget", "Campaign total budget"] },
      { tool: "Google Ads", path: ["Campaigns", "Campaigns", "Budget column", "View budget report"] }
    ],
    howto: [
      "Create a new campaign with the plus button and complete bidding and settings.",
      "In the Budget section, choose 'Campaign total budget' instead of the average daily budget.",
      "Enter the total amount, then set the Start date and End date.",
      "Publish the campaign; for a daily budget, simply enter the average daily amount instead."
    ],
    results: {
      label: "Open the budget report",
      steps: [
        "Go to Campaigns, hover over the campaign's amount in the Budget column (or click the pencil) and click 'View budget report'.",
        "Read the chart: the grey line is the monthly spending limit and the blue line is cost to date.",
        "Below the chart, check daily cost against the daily maximum; arrows mark days the budget changed."
      ]
    },
    tips: [
      "Total budgets only work on new campaigns, can't be switched to daily later, and run 3–90 days (up to a year for Demand Gen and YouTube).",
      "With a daily budget, Google can spend up to twice the amount on one day but no more than about 30.4 times it in a month.",
      "The budget report covers campaigns with average daily budgets only."
    ],
    lessons: ["10.2"]
  },
  {
    id: "seasonality-adjustment",
    name: "Create a seasonality adjustment",
    cat: "Bidding, budgets and audiences",
    aka: ["seasonal adjustment", "sale event bidding", "advanced controls"],
    what: "A seasonality adjustment tells Smart Bidding to expect a conversion rate change (for example +40%) between set dates, such as a short sale or Eid offer.",
    why: "Smart Bidding reacts to sudden short events slowly; the adjustment lets it bid up or down from the first hour.",
    where: [
      { tool: "Google Ads", path: ["Tools", "Budgets and bidding", "Adjustments", "Seasonal", "+"] }
    ],
    howto: [
      "Go to Tools, then Budgets and bidding, then Adjustments, and select Seasonal at the top.",
      "Click the plus button; under 'Adjustment type' choose Conversion rate.",
      "Enter a name and the event's start and end dates and times.",
      "Under Scope, choose Campaign type or Specific campaigns.",
      "Under 'Conversion rate adjustment', enter the expected change, such as +30%.",
      "Click Save, then Create seasonality adjustment."
    ],
    results: {
      label: "Check the adjustment ran",
      steps: [
        "The Seasonal tab lists each adjustment with its dates and status.",
        "Open the bid strategy report for affected campaigns to compare results during the event with the weeks before."
      ]
    },
    tips: [
      "Use for events of 1–7 days; it works poorly over more than 14 days, and Smart Bidding already handles regular seasons like Ramadan.",
      "Works with Target CPA and Target ROAS in Search, Shopping and Display, and with all strategies in Performance Max; not Travel campaigns.",
      "Adjustments made from a manager account don't apply to client accounts linked afterwards."
    ],
    lessons: ["10.3", "11.1"]
  },
  {
    id: "data-exclusions",
    name: "Add a data exclusion for a tracking outage",
    cat: "Bidding, budgets and audiences",
    aka: ["exclude bad conversion data", "tracking outage", "advanced controls"],
    what: "A data exclusion tells Smart Bidding to ignore conversion data from a set period when tracking was broken or wrong.",
    why: "Without it, Smart Bidding learns from the broken days and lowers or inflates bids for weeks afterwards.",
    where: [
      { tool: "Google Ads", path: ["Tools", "Budgets and bidding", "Adjustments", "Exclusions", "+"] }
    ],
    howto: [
      "Go to Tools, then Budgets and bidding, then Adjustments, and select the Exclusions tab.",
      "Click the plus button.",
      "Next to Settings, enter a name and description, for example 'Tag missing after site update'.",
      "Enter the start and end date and time of the bad data.",
      "Next to Scope, select the campaigns and devices affected.",
      "Click Save, then Create data exclusion."
    ],
    results: {
      label: "Confirm the exclusion",
      steps: [
        "The Exclusions tab lists each exclusion with its dates and scope.",
        "Reports still show the affected conversions; only Smart Bidding ignores them.",
        "Check Goals, then Conversions, then Summary to confirm tracking is recording again."
      ]
    },
    tips: [
      "Available for Search, Display, Shopping and Performance Max with conversion-based Smart Bidding; not Hotel or Travel.",
      "Use rarely and for short periods, and don't remove an exclusion once applied.",
      "After applying one, review CPA or ROAS targets and budgets."
    ],
    lessons: ["11.1", "8.4"]
  },
  {
    id: "conversion-value-rules",
    name: "Set up conversion value rules",
    cat: "Bidding, budgets and audiences",
    aka: ["value rules", "value adjustments", "adjust conversion value"],
    what: "Conversion value rules raise or set the value of a conversion when it comes from a chosen location, device or audience (such as a customer list).",
    why: "Value-based bidding then pays more for the leads or sales that are worth more to your business, without changing your tag.",
    where: [
      { tool: "Google Ads", path: ["Goals", "Conversions", "Value rules", "Create conversion value rule"] }
    ],
    howto: [
      "Go to Goals, then Conversions, then Value rules.",
      "Click Create conversion value rule.",
      "Choose the condition: Location, Device or Audience, and pick the values (for example Lahore, Mobile or a customer list).",
      "In the Value section, choose Add (or Multiply) and enter the adjustment; Set is in beta in some accounts.",
      "Choose whether it applies to the account or to specific campaigns, then click Save."
    ],
    results: {
      label: "See adjusted values",
      steps: [
        "The rule appears in the Value rules table with its status.",
        "The Conv. value column in campaign and conversion action tables now includes the adjustment.",
        "Compare Conv. value with value per conversion before and after the rule start date."
      ]
    },
    tips: [
      "Only one rule applies to a given conversion; once you use a condition type, later rules must use the same condition types.",
      "For 'new customer' value, use the customer acquisition goal rather than a value rule.",
      "Rules only change bidding in Maximise conversion value, Target ROAS and Performance Max."
    ],
    lessons: ["11.4", "5.5"]
  },
  {
    id: "new-customer-acquisition",
    name: "Set up the new customer acquisition goal",
    cat: "Bidding, budgets and audiences",
    aka: ["NCA", "customer lifecycle goals", "new customer value", "new customer only", "customer acquisition"],
    what: "Part of customer lifecycle goals: Google adds extra value for, or bids only for, new customers, using your customer lists to tell new from existing. Lapsed-customer (re-engagement) modes are also offered, some in beta.",
    why: "Stops Performance Max and Search from spending most of the budget on people who would have bought anyway.",
    where: [
      { tool: "Google Ads", path: ["Goals", "Summary", "Customer acquisition", "Set up"] },
      { tool: "Google Ads", path: ["Campaigns", "Select a campaign", "Settings", "Customer acquisition"] }
    ],
    howto: [
      "Go to Goals, then Summary, and under the 'Customer acquisition' panel click Set up.",
      "Choose the modes you want, such as New customers or New customers (high value).",
      "Add audience lists of existing customers (Customer Match lists, converters or website segments).",
      "Enter the extra value for a new customer, or accept Google's recommended value.",
      "Open each campaign's Settings, find Customer acquisition and choose 'Bid higher for new customers' or 'Only bid for new customers'.",
      "Save."
    ],
    results: {
      label: "Measure new customers",
      steps: [
        "Add the 'New customers' and 'New customer lifetime value' columns to the Campaigns table.",
        "Conv. value now includes the extra new-customer value; compare it with your sales data."
      ]
    },
    tips: [
      "Value modes need a Purchase goal using a website conversion action; New Customer Only works for other goals.",
      "Available for Search, Performance Max and some Video and Demand Gen campaigns; keep customer lists fresh or 'new' will be wrong.",
      "Healthcare and other sensitive categories can't use customer lists, which limits this goal."
    ],
    lessons: ["12.3", "6.3"]
  },
  {
    id: "performance-planner",
    name: "Forecast spend with Performance Planner",
    cat: "Bidding, budgets and audiences",
    aka: ["budget forecast", "forecasting tool", "spend planner"],
    what: "Performance Planner forecasts clicks, conversions or conversion value for different budgets and targets over a future date range, using your campaign history.",
    why: "It shows where extra budget would earn the most before a busy season, and how much you lose by underfunding.",
    where: [
      { tool: "Google Ads", path: ["Tools", "Planning", "Performance Planner", "+"] }
    ],
    howto: [
      "Go to Tools, then Planning, then Performance Planner.",
      "Click the plus button to create a plan, or open a suggested plan at the top.",
      "Select the campaigns, the date range and the key metric (for example Conversions or Conv. value).",
      "Click Create to open the forecast page.",
      "Change total spend or targets and watch the forecast curve update.",
      "Review the per-campaign recommendations, then download or apply them."
    ],
    results: {
      label: "Read the forecast",
      steps: [
        "The draft plan shows forecast metrics at your planned spend compared with current spend and the previous period.",
        "Return to the plan after the period ends to compare actual results with the forecast."
      ]
    },
    tips: [
      "Campaigns need at least several days of history with conversions; brand-new campaigns aren't forecast well.",
      "With Target CPA, Target ROAS or Maximise conversions or value, you can't plan for Clicks.",
      "Forecasts don't know about your price changes or stock; adjust for them yourself."
    ],
    lessons: ["10.2", "10.3"]
  },
  {
    id: "reach-planner",
    name: "Plan YouTube campaigns with Reach Planner",
    cat: "Bidding, budgets and audiences",
    aka: ["YouTube planner", "media plan", "reach forecast"],
    what: "Reach Planner forecasts how many unique people your YouTube ads will reach, and how often, for a budget, audience and mix of ad formats.",
    why: "It lets you size a video budget and choose formats before spending, based on reach and frequency rather than guesses.",
    where: [
      { tool: "Google Ads", path: ["Tools", "Planning", "Reach Planner", "+"] }
    ],
    howto: [
      "Go to Tools, then Planning, then Reach Planner.",
      "Click the plus button to start a plan.",
      "Select the country or region, currency and date range (1–92 days).",
      "Set the audience: age, gender and audience segments.",
      "Choose a recommended format mix or 'Create your own' to pick formats and budgets.",
      "Click View forecast, then Save and name the plan."
    ],
    results: {
      label: "Read the reach forecast",
      steps: [
        "The forecast shows on-target reach, average frequency and the reach curve as budget rises.",
        "Use the demographics breakdown to check you are reaching the right people.",
        "Saved plans need a forecast refresh before you can see the curve again."
      ]
    },
    tips: [
      "Reach Planner doesn't support ages 13–17.",
      "Plans are forecasts, not reservations; prices and reach change by the time you launch."
    ],
    lessons: ["6.5"]
  },
  {
    id: "impression-share-columns",
    name: "Add impression share and lost IS columns",
    cat: "Bidding, budgets and audiences",
    aka: ["search impression share", "lost IS budget", "lost IS rank", "top impression share"],
    what: "Impression share columns show the percentage of eligible impressions you received, and how many you lost because of budget or ad rank.",
    why: "They tell you whether you can grow by adding budget (lost to budget) or need better bids, ads and Quality Score (lost to rank).",
    where: [
      { tool: "Google Ads", path: ["Campaigns", "Campaigns", "Columns", "Modify columns", "Competitive metrics"] },
      { tool: "Google Ads", path: ["Campaigns", "Audiences, keywords and content", "Search keywords", "Columns"] }
    ],
    howto: [
      "Go to the Campaigns, Ad groups or Search keywords table.",
      "Click the Columns icon above the table, then Modify columns.",
      "Open Competitive metrics.",
      "Tick Search impr. share, Search lost IS (budget), Search lost IS (rank) and Search top IS.",
      "Click Apply; save the column set to reuse it."
    ],
    results: {
      label: "Read the columns",
      steps: [
        "High 'lost IS (budget)' with good profit means the campaign can take more budget.",
        "High 'lost IS (rank)' means bids, ad quality or landing pages hold you back.",
        "Display impression share columns are in the same section for Display traffic."
      ]
    },
    tips: [
      "Impression share data is delayed about a day and shows '< 10%' when very low.",
      "Lost IS (budget) isn't available at ad group level; lost IS (rank) is hidden at ad group level if budget ran out during the date range."
    ],
    lessons: ["8.1"]
  },
  {
    id: "auction-insights",
    name: "Use the Auction insights report",
    cat: "Bidding, budgets and audiences",
    aka: ["competitor report", "overlap rate", "outranking share"],
    what: "Auction insights compares your impression share, overlap rate, position above rate, top of page rate and outranking share with other advertisers in the same auctions.",
    why: "It shows which competitors are bidding on your keywords, when they enter, and whether a drop in results came from new competition.",
    where: [
      { tool: "Google Ads", path: ["Campaigns", "Insights and reports", "Auction insights"] },
      { tool: "Google Ads", path: ["Campaigns", "Audiences, keywords and content", "Search keywords", "Tick keywords", "Auction insights"] }
    ],
    howto: [
      "Select a campaign (or the whole account) in the campaign picker.",
      "Go to Insights and reports, then Auction insights.",
      "Set the date range, ideally the last 30 days compared with the period before.",
      "Read the list of domains and their metrics against 'You'.",
      "Use Segment, then Time, then Week to see when a competitor started appearing."
    ],
    results: {
      label: "Read the competition",
      steps: [
        "Overlap rate shows how often a competitor showed when you did; position above rate shows how often they ranked above you.",
        "Download the report to track competitors month to month."
      ]
    },
    tips: [
      "The report needs enough data; low-volume keywords and campaigns may show nothing.",
      "It shows domains, not keywords or bids; it can't tell you what competitors pay."
    ],
    lessons: ["8.1", "9.6"]
  },
  {
    id: "audience-manager",
    name: "Open Audience manager",
    cat: "Bidding, budgets and audiences",
    aka: ["audience lists", "remarketing lists", "your data segments", "shared library audiences"],
    what: "Audience manager is where you create and manage audience segments for the account: your data segments (website, app, YouTube, customer lists), custom segments, combined segments and data sources.",
    why: "One place to build lists once and reuse them across campaigns, and to check list sizes and tag health.",
    where: [
      { tool: "Google Ads", path: ["Tools", "Shared library", "Audience manager"] },
      { tool: "Google Ads Editor", path: ["Shared library", "Audiences"] }
    ],
    howto: [
      "Go to Tools, then Shared library, then Audience manager.",
      "Use the Segments page; it opens on 'Your data segments' by default.",
      "Switch to Custom segments or Combined segments using the tabs at the top.",
      "Click the plus button to create a segment.",
      "Open 'Your data sources' to check the Google tag, linked YouTube channel, apps and GA4."
    ],
    results: {
      label: "Check list sizes",
      steps: [
        "The size columns show estimated users per network (Search, YouTube, Display, Gmail).",
        "Status shows whether a list is open, closed, too small or not eligible for a campaign type."
      ]
    },
    tips: [
      "Lists need at least 1,000 active users to serve on Search and YouTube, and 100 on Display.",
      "Personalised advertising rules mean healthcare and other sensitive categories can't target remarketing or customer lists."
    ],
    lessons: ["6.7"]
  },
  {
    id: "customer-match",
    name: "Upload a Customer Match list",
    cat: "Bidding, budgets and audiences",
    aka: ["customer list", "email list upload", "CRM audience", "first-party data"],
    what: "Customer Match lets you upload customer emails, phone numbers or addresses so Google can show ads to, exclude or bid differently for matching signed-in users.",
    why: "Your customers are your best data: use them to exclude buyers, upsell, find new customers in Performance Max and feed the new customer goal.",
    where: [
      { tool: "Google Ads", path: ["Tools", "Shared library", "Audience manager", "+", "Customer list"] },
      { tool: "Google Ads", path: ["Tools", "Data manager"] }
    ],
    howto: [
      "Go to Tools, then Shared library, then Audience manager, click the plus button and choose Customer list.",
      "Choose to upload plain text (Google hashes it) or already hashed data.",
      "Download the template and format a CSV with Email, Phone, First Name, Last Name, Country and Zip columns.",
      "Name the segment, upload the file and tick the policy confirmation.",
      "Set the membership duration and click Upload and create list.",
      "For automatic syncing from a CRM, connect it through Data manager instead."
    ],
    results: {
      label: "Check the match rate",
      steps: [
        "After upload a success page shows rows uploaded; the match rate appears once processed, within about 48 hours.",
        "In Audience manager, check list size and eligibility for each network."
      ]
    },
    tips: [
      "Eligibility needs a good policy record and payment history; data must be collected first-party, with consent.",
      "Since April 2026, new API integrations must upload Customer Match through the Data Manager API, not the Google Ads API.",
      "Not allowed for healthcare and other sensitive categories under personalised advertising policy."
    ],
    lessons: ["12.1", "6.7"]
  },
  {
    id: "remarketing-segments",
    name: "Create website visitor, YouTube or app user segments",
    cat: "Bidding, budgets and audiences",
    aka: ["remarketing list", "retargeting", "your data segments", "RLSA", "audience list"],
    what: "Your data segments collect people who visited your website, watched or engaged with your YouTube channel, or used your app, so you can target, observe or exclude them.",
    why: "Past visitors and viewers convert at a much higher rate, and excluding recent buyers saves money.",
    where: [
      { tool: "Google Ads", path: ["Tools", "Shared library", "Audience manager", "+", "Website visitors"] },
      { tool: "Google Ads", path: ["Tools", "Shared library", "Audience manager", "+", "YouTube users"] },
      { tool: "Google Ads", path: ["Tools", "Shared library", "Audience manager", "+", "App users"] }
    ],
    howto: [
      "Go to Tools, then Shared library, then Audience manager.",
      "Click the plus button and choose Website visitors, YouTube users or App users.",
      "Enter a clear segment name, such as 'Cart visitors 30 days'.",
      "Set the rules, for example visitors of a page whose URL contains '/cart', or people who viewed any video from a channel.",
      "Choose whether to prefill with past visitors from the last 30 days, and set the membership duration.",
      "Click Create segment."
    ],
    results: {
      label: "Check the segment fills",
      steps: [
        "In Audience manager, watch the size columns grow over the following days.",
        "If size stays at zero, check the Google tag or YouTube link under 'Your data sources'."
      ]
    },
    tips: [
      "Website segments need the Google tag; YouTube segments need the channel linked; app segments need the app linked through Firebase or an app analytics partner.",
      "Segments need 1,000 active users for Search and YouTube and 100 for Display before they serve.",
      "Healthcare advertisers can't use remarketing under personalised advertising policy."
    ],
    lessons: ["6.6"]
  },
  {
    id: "custom-segments",
    name: "Create a custom segment",
    cat: "Bidding, budgets and audiences",
    aka: ["custom audience", "custom intent", "custom affinity"],
    what: "A custom segment is an audience you build from search terms, interests, website URLs and app names that describe your ideal customer.",
    why: "It reaches people who are researching what you sell, without needing your own data, in Demand Gen, Video, Display and Performance Max signals.",
    where: [
      { tool: "Google Ads", path: ["Tools", "Shared library", "Audience manager", "Custom segments", "+"] }
    ],
    howto: [
      "Go to Tools, then Shared library, then Audience manager, and open the Custom segments tab.",
      "Click the plus button.",
      "Enter a segment name.",
      "Choose 'People who searched for any of these terms on Google' and add search terms, or 'People with any of these interests or purchase intentions'.",
      "Add competitor or category website URLs and apps under 'Expand segment' if useful.",
      "Click Save, then add the segment to a campaign, ad group or audience signal."
    ],
    results: {
      label: "Check segment performance",
      steps: [
        "Go to Campaigns, then Audiences, keywords and content, then Audiences to see clicks, conversions and cost for the segment.",
        "Size estimates appear when you build the segment."
      ]
    },
    tips: [
      "URLs and apps describe the audience; ads don't show on those sites or apps.",
      "Custom segments can't be shared between accounts and don't appear in manager account Audience manager."
    ],
    lessons: ["6.7"]
  },
  {
    id: "targeting-vs-observation",
    name: "Add audiences as Targeting or Observation",
    cat: "Bidding, budgets and audiences",
    aka: ["observation mode", "bid only", "target and bid", "optimised targeting", "audience exclusions"],
    what: "Audiences added with Targeting narrow who sees the ads; with Observation they only report and inform bids. Optimised targeting lets Google reach beyond your chosen audiences.",
    why: "Observation on Search shows which audiences convert better without cutting reach; Targeting keeps Display and Demand Gen spend on the right people.",
    where: [
      { tool: "Google Ads", path: ["Campaigns", "Audiences, keywords and content", "Audiences", "Edit audience segments"] },
      { tool: "Google Ads", path: ["Campaigns", "Ad groups", "Select an ad group", "Settings", "Optimised targeting"] }
    ],
    howto: [
      "Go to Campaigns, then Audiences, keywords and content, then Audiences.",
      "Click Edit audience segments and choose the campaign or ad group.",
      "Choose Targeting or Observation (Search and Shopping default to Observation).",
      "Browse or search segments, tick the ones you want, and click Save.",
      "Add exclusions in the Exclusions section, for example recent buyers.",
      "For Demand Gen, Display or Video, open ad group settings and tick or untick Optimised targeting."
    ],
    results: {
      label: "Compare audience results",
      steps: [
        "The Audiences page table shows clicks, conversions, cost per conversion and conv. value per segment.",
        "On Search, compare observed segments with the campaign average to decide on bid adjustments or separate campaigns."
      ]
    },
    tips: [
      "Optimised targeting is always on in Performance Max and can drift away from your segments; turn it off when reach must stay tight.",
      "Display campaigns are moving into Demand Gen, where Display reach is controlled at ad group level through channel controls.",
      "With Smart Bidding, bid adjustments on audiences are ignored except device -100%; observation still informs bidding."
    ],
    lessons: ["6.7"]
  },
  {
    id: "audience-reports",
    name: "View audience and demographics reports",
    cat: "Bidding, budgets and audiences",
    aka: ["demographics report", "age gender report", "audience insights", "audience performance"],
    what: "The Audiences page reports performance by audience segment, exclusion and demographic (age, gender, household income, parental status).",
    why: "It shows who actually converts, so you can exclude wasteful groups, adjust bids or build new campaigns for strong segments.",
    where: [
      { tool: "Google Ads", path: ["Campaigns", "Audiences, keywords and content", "Audiences"] },
      { tool: "Google Ads", path: ["Campaigns", "Insights and reports", "Insights"] }
    ],
    howto: [
      "Go to Campaigns, then Audiences, keywords and content, then Audiences.",
      "Choose Account, Campaign or Ad group view at the top of the page.",
      "In the Demographics card, switch between Age, Gender, Household income, Parental status and Combination.",
      "Click Show table to see impressions, conversions and cost per segment, and use Columns to add more.",
      "Open the Insights page to see audience insights about who is converting."
    ],
    results: {
      label: "Act on the report",
      steps: [
        "Compare cost per conversion or conv. value across ages and genders.",
        "Exclude or lower bids on groups with high cost and no conversions, if you have enough data.",
        "Check 'Unknown' rows; a large share there is normal and shouldn't be excluded."
      ]
    },
    tips: [
      "Wait for enough conversions per segment before acting; small numbers mislead.",
      "Demographic exclusions aren't allowed in some sensitive categories such as housing, employment and credit in certain countries."
    ],
    lessons: ["6.7", "8.4"]
  }
]);
