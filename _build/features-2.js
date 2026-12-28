/* Google Ads feature guides, part 2: Search campaigns, keywords and ads. Checked December 2026. */
window.FEATURES = (window.FEATURES || []).concat([
  {
    id: "search-campaign-create",
    name: "Create a Search campaign",
    cat: "Search campaigns, keywords and ads",
    aka: ["new campaign", "search network campaign", "text ads campaign"],
    what: "A Search campaign shows text ads on Google Search when people type queries that match your keywords or, with AI Max, related searches.",
    why: "It reaches people at the moment they are looking for what you sell, which is usually the most profitable traffic in Google Ads.",
    where: [
      { tool: "Google Ads", path: ["Create", "Campaign"] },
      { tool: "Google Ads", path: ["Campaigns", "Campaigns", "+ New campaign"] }
    ],
    howto: [
      "Click Create in the left menu and choose Campaign.",
      "Pick an objective such as Sales or Leads, or choose 'Create a campaign without guidance'.",
      "Confirm the conversion goals you want to optimise for; a Search campaign needs at least one conversion goal.",
      "Select Search as the campaign type, add your website and a campaign name, then click Continue.",
      "Under Networks, untick 'Include Google search partners' and 'Include Google Display Network' to keep spend on Google Search.",
      "Set locations, bidding and budget, then add ad groups with keywords and a responsive search ad.",
      "Review the summary page, fix any warnings and click Publish campaign."
    ],
    results: {
      label: "Check it is running",
      steps: [
        "Go to Campaigns › Campaigns and check the Status column says Eligible rather than Under review, Limited or Not eligible.",
        "Open the campaign's Overview to see clicks, cost and conversions once data starts arriving, usually within a few hours."
      ]
    },
    tips: [
      "The Display Network box is ticked by default for Search campaigns; leaving it on sends budget to low-intent display placements.",
      "Google Ads may suggest a budget well above what you need; type your own figure.",
      "Healthcare and other sensitive categories face ad and personalised advertising restrictions; check policy before launch."
    ],
    lessons: ["4.6", "1.2", "4.4"]
  },
  {
    id: "keyword-planner",
    name: "Find keywords and search volume with Keyword Planner",
    cat: "Search campaigns, keywords and ads",
    aka: ["keyword tool", "keyword research", "search volume", "traffic estimator", "forecasts"],
    what: "Keyword Planner is the free research tool inside Google Ads. It has two options: 'Discover new keywords' and 'Get search volume and forecasts'.",
    why: "It shows how often people search for terms, roughly what top-of-page bids cost, and what a list of keywords might deliver for a given budget.",
    where: [
      { tool: "Google Ads", path: ["Tools", "Planning", "Keyword Planner"] }
    ],
    howto: [
      "Click Tools in the left menu, open Planning and select Keyword Planner.",
      "Choose 'Discover new keywords' and enter up to 10 product or service terms, or a website URL, then click Get results.",
      "Set the location, language and date range at the top so volumes reflect your market.",
      "Filter out irrelevant ideas, then tick the useful ones and click 'Add keywords' to send them to a plan or ad group.",
      "Choose 'Get search volume and forecasts' and paste or upload your keyword list to see monthly searches.",
      "Open the Forecast tab and change the bid strategy and budget to see estimated clicks, cost and conversions."
    ],
    results: {
      label: "Read the forecast",
      steps: [
        "Saved plans are listed on the Keyword Planner page; open one and click Forecast for estimated clicks, impressions, cost and conversions.",
        "Forecasts refresh daily and use the last 7–10 days of data adjusted for seasonality."
      ]
    },
    tips: [
      "Accounts with little or no spend see wide volume ranges like 1K–10K instead of exact numbers.",
      "Very low-volume and sensitive keywords (common in health) may show no data at all.",
      "Top-of-page bid ranges are rough guides, not the price you will pay."
    ],
    lessons: ["3.2"]
  },
  {
    id: "match-types",
    name: "Add keywords with match types",
    cat: "Search campaigns, keywords and ads",
    aka: ["broad match", "phrase match", "exact match", "keyword match types", "campaign-level broad match"],
    what: "Keywords are added per ad group with a match type: broad (no symbols), “phrase” (in quotes) or [exact] (in brackets). The old campaign-level broad match setting was folded into AI Max from September 2026.",
    why: "Match types decide how loosely Google can match your keyword to real searches, which controls reach, relevance and wasted spend.",
    where: [
      { tool: "Google Ads", path: ["Campaigns", "Audiences, keywords and content", "Search keywords", "+ Add keywords"] },
      { tool: "Google Ads Editor", path: ["Keywords and targeting", "Keywords", "+ Add keyword"] }
    ],
    howto: [
      "Open the campaign, click Audiences, keywords and content, then Search keywords.",
      "Click the plus button and select the ad group that should receive the keywords.",
      "Type one keyword per line: plain text for broad, wrap in quotation marks for phrase, square brackets for exact.",
      "Click Save to add them; anything without symbols defaults to broad match.",
      "Change a match type later by clicking the keyword's Match type cell and choosing a new option.",
      "For campaign-wide broad reach, turn on AI Max in campaign Settings instead of the retired campaign-level broad match setting."
    ],
    results: {
      label: "See how keywords perform",
      steps: [
        "On Search keywords, add the Match type, Conversions and Cost/conv. columns to compare match types.",
        "Open Insights and reports › Search terms to see the real searches each keyword matched."
      ]
    },
    tips: [
      "Broad match works best with Smart Bidding and solid conversion tracking; with manual CPC it can waste money fast.",
      "Exact and phrase still match close variants and same-meaning searches, so review search terms weekly.",
      "Campaigns that used campaign-level broad match were upgraded to AI Max with search term matching on from September 2026."
    ],
    lessons: ["3.3", "3.5"]
  },
  {
    id: "ai-max-search",
    name: "Turn on AI Max for Search campaigns",
    cat: "Search campaigns, keywords and ads",
    aka: ["AI Max", "search term matching", "final URL expansion", "text customisation", "DSA upgrade"],
    what: "AI Max is a one-click campaign setting that adds search term matching (keywordless reach), text customisation and final URL expansion to a Search campaign. Dynamic Search Ads are being retired into it, with automatic upgrades from February 2027.",
    why: "It finds converting searches your keywords miss and tailors headlines and landing pages to each query, while keeping your keywords and controls.",
    where: [
      { tool: "Google Ads", path: ["Campaigns", "Campaigns", "Select campaign", "Settings", "AI Max"] },
      { tool: "Google Ads", path: ["Campaigns", "Insights and reports", "Search terms"] }
    ],
    howto: [
      "Open the Search campaign, go to Settings and find the AI Max section.",
      "Switch AI Max on; text customisation and final URL expansion turn on with it.",
      "Untick text customisation or final URL expansion separately if you need tight control over copy or landing pages.",
      "Add URL exclusions or URL inclusions, brand inclusions/exclusions and locations of interest at ad group level as needed.",
      "Turn search term matching off for any ad group that must stay keyword-only, using that ad group's settings.",
      "For DSA campaigns, use the upgrade banner or campaign settings to move to AI Max; dynamic ad groups become standard ad groups."
    ],
    results: {
      label: "See what AI Max added",
      steps: [
        "Open Insights and reports › Search terms and choose 'Search terms and ad combinations' from the drop-down to see queries, headlines and landing pages AI Max used.",
        "Look for the match type 'AI Max' in the search terms table to separate keywordless matches from keyword matches.",
        "Run an AI Max experiment from Campaigns › Experiments to measure lift before committing."
      ]
    },
    tips: [
      "Search term matching needs a conversion-based Smart Bidding strategy; it does not work with Manual CPC.",
      "With final URL expansion on, pinned RSA assets may be ignored when a different URL is chosen.",
      "Healthcare advertisers should check generated text against policy and claims rules."
    ],
    lessons: ["3.3", "9.2", "4.3"]
  },
  {
    id: "negative-keywords",
    name: "Add negative keywords and negative keyword lists",
    cat: "Search campaigns, keywords and ads",
    aka: ["negatives", "exclude keywords", "negative keyword list", "shared negatives"],
    what: "Negative keywords stop ads showing for searches that contain certain words. They can be added to an ad group, a campaign, or a shared list applied to many campaigns.",
    why: "They cut wasted spend on irrelevant searches such as 'free', 'jobs' or competitor names you do not want.",
    where: [
      { tool: "Google Ads", path: ["Campaigns", "Audiences, keywords and content", "Search keywords", "Negative search keywords"] },
      { tool: "Google Ads", path: ["Tools", "Shared library", "Exclusion lists", "Negative keyword lists"] }
    ],
    howto: [
      "Open Audiences, keywords and content › Search keywords and click the Negative search keywords tab.",
      "Click the plus button and choose whether to add to an ad group, a campaign, or a negative keyword list.",
      "Enter one negative per line, using quotes for phrase and brackets for exact; plain words act as broad negatives.",
      "Click Save.",
      "For a shared list, go to Tools › Shared library › Exclusion lists, open Negative keyword lists and click the plus button.",
      "Name the list, add keywords, save, then select it and click 'Apply to campaigns'."
    ],
    results: {
      label: "Check negatives are working",
      steps: [
        "In Insights and reports › Search terms, confirm the excluded searches no longer appear for new dates.",
        "On the Negative search keywords tab, look for a 'Conflicts' warning that shows negatives blocking your own keywords."
      ]
    },
    tips: [
      "Negative keywords do not match close variants or misspellings; add those separately.",
      "Each list holds up to 5,000 negatives and an account can have up to 20 lists.",
      "Negatives on Display placements are less precise than on Search."
    ],
    lessons: ["3.4"]
  },
  {
    id: "account-negative-keywords",
    name: "Add account-level negative keywords",
    cat: "Search campaigns, keywords and ads",
    aka: ["account negatives", "account negative keyword list", "brand safety negatives"],
    what: "Account-level negative keywords are a single list in Account settings that applies to every eligible Search, Shopping and Performance Max campaign.",
    why: "One list blocks unwanted searches everywhere, including Performance Max, without attaching lists campaign by campaign.",
    where: [
      { tool: "Google Ads", path: ["Admin", "Account settings", "Negative keywords"] }
    ],
    howto: [
      "Click Admin in the left menu, then Account settings.",
      "Open the Negative keywords section.",
      "Click the plus button or 'Add negative keywords' and enter one term per line, using quotes or brackets for phrase or exact.",
      "Click Save.",
      "To edit, hover over a term and click the pencil icon; to remove, tick the box and click Remove."
    ],
    results: {
      label: "Confirm the block works",
      steps: [
        "Check Insights and reports › Search terms across campaigns to confirm the blocked terms stop appearing for new dates.",
        "For Performance Max, check the PMax search terms view the same way."
      ]
    },
    tips: [
      "The limit is 1,000 account-level negative keywords.",
      "Use this for terms you never want, such as 'jobs' or 'free'; keep campaign-specific negatives at campaign level.",
      "Use brand lists rather than negatives to exclude brand searches in AI Max and Performance Max."
    ],
    lessons: ["3.4"]
  },
  {
    id: "search-terms-report",
    name: "Use the Search terms report",
    cat: "Search campaigns, keywords and ads",
    aka: ["search query report", "SQR", "search terms", "queries report"],
    what: "The Search terms report lists the actual searches that triggered your ads, with the keyword and match type that matched them.",
    why: "It is where you find new keywords to add and wasteful searches to block, which is the core weekly task in Search.",
    where: [
      { tool: "Google Ads", path: ["Campaigns", "Insights and reports", "Search terms"] },
      { tool: "Google Ads Editor", path: ["Tools", "Search terms"] }
    ],
    howto: [
      "Open a campaign or ad group, click Insights and reports, then Search terms.",
      "Set the date range to at least the last 30 days and sort by Cost or Clicks.",
      "Add the Keyword and Match type columns to see what triggered each search.",
      "Tick useful searches and click 'Add as keyword', choosing the ad group and match type.",
      "Tick irrelevant searches and click 'Add as negative keyword', choosing ad group, campaign or a negative keyword list.",
      "Click Save."
    ],
    results: {
      label: "Review search themes",
      steps: [
        "Open Insights and reports › Insights and scroll to the Search terms insights card to see searches grouped into themes, including ones hidden from the main report.",
        "For AI Max, choose 'Search terms and ad combinations' from the report drop-down to see headlines and landing pages used."
      ]
    },
    tips: [
      "Searches with very low volume are hidden for privacy, so the report never shows 100% of spend.",
      "Terms added as negatives from here default to negative exact match; edit the symbols if you want broader blocking.",
      "Performance Max has its own search terms view under the same menu."
    ],
    lessons: ["3.4", "3.5"]
  },
  {
    id: "brand-lists",
    name: "Use brand lists for brand inclusions and exclusions",
    cat: "Search campaigns, keywords and ads",
    aka: ["brand exclusions", "brand inclusions", "brand settings", "competitor exclusions"],
    what: "Brand lists are shared lists of brands. Search campaigns can use them to only show for those brands (inclusions) or never show for them (exclusions); Performance Max supports exclusions.",
    why: "They control brand and competitor traffic with broad match and AI Max better than long negative keyword lists, and cover misspellings and variants.",
    where: [
      { tool: "Google Ads", path: ["Tools", "Shared library", "Brand lists"] },
      { tool: "Google Ads", path: ["Campaigns", "Campaigns", "Select campaign", "Settings", "AI Max"] }
    ],
    howto: [
      "Click Tools, open Shared library and select Brand lists.",
      "Click the plus button, name the list and search for brands to add; request a brand if it is missing.",
      "Click Save.",
      "Open the Search campaign's Settings and find the brand settings, now inside the AI Max panel for AI Max campaigns.",
      "Choose Brand inclusions to serve only on listed brands, or Brand exclusions to block them, select the list and save.",
      "Apply a list to many campaigns at once by selecting them in the Campaigns table and using Edit."
    ],
    results: {
      label: "Check brand traffic",
      steps: [
        "In Insights and reports › Search terms, confirm brand searches stop (exclusions) or are the only matches (inclusions) for new dates.",
        "Watch impressions and conversions after applying; brand settings reduce reach."
      ]
    },
    tips: [
      "Brand inclusions apply to broad match and AI Max search term matching; exact and phrase keywords still serve as normal.",
      "Only brands in Google's database can be added; very small brands may need a negative keyword instead.",
      "There is no extra cost to use brand lists."
    ],
    lessons: ["9.6", "3.4"]
  },
  {
    id: "rsa-create",
    name: "Create a responsive search ad",
    cat: "Search campaigns, keywords and ads",
    aka: ["RSA", "text ad", "expanded text ad", "pinning", "ad strength"],
    what: "A responsive search ad holds up to 15 headlines and 4 descriptions that Google combines into the best ad for each search. It is the only text ad you can create in Search.",
    why: "Many assets let Google test combinations automatically, and pinning lets you lock must-show messages in place.",
    where: [
      { tool: "Google Ads", path: ["Campaigns", "Ads", "+ Responsive search ad"] },
      { tool: "Google Ads Editor", path: ["Ads", "Responsive search ads", "+ Add responsive search ad"] }
    ],
    howto: [
      "Open the ad group, click Ads in the left menu, click the plus button and choose Responsive search ad.",
      "Enter the final URL and the two display path fields.",
      "Add at least 8–10 distinct headlines (30 characters each) including your main keyword in at least one.",
      "Add 3–4 descriptions of up to 90 characters each.",
      "To pin, hover over a headline, click the pin icon and choose a position; pin only one or two must-show lines.",
      "Watch the Ad strength meter on the right, use its suggestions, then click Save ad."
    ],
    results: {
      label: "Check ad strength and results",
      steps: [
        "In the Ads table, the Ad strength column shows Poor, Average, Good or Excellent; click it for suggestions.",
        "Click 'View asset details' under the ad to see each headline's performance rating."
      ]
    },
    tips: [
      "Ad strength is a guide to variety, not an auction factor; do not chase Excellent at the cost of message quality.",
      "Pinning every position reduces testing to almost nothing and lowers ad strength.",
      "Call-only ads can no longer be created; use an RSA with a call asset."
    ],
    lessons: ["4.1", "4.3"]
  },
  {
    id: "ai-assets",
    name: "Generate headlines and descriptions with AI",
    cat: "Search campaigns, keywords and ads",
    aka: ["automatically created assets", "ACA", "text customisation", "Gemini", "generative AI ads"],
    what: "Google Ads can suggest headlines and descriptions with Gemini while you build an RSA, and text customisation (formerly automatically created assets) generates extra copy at campaign level. From September 2026 text customisation sits inside AI Max.",
    why: "It speeds up writing ad variations and fills gaps in your assets, while you keep approval of what you add.",
    where: [
      { tool: "Google Ads", path: ["Campaigns", "Ads", "+ Responsive search ad", "AI suggestions panel"] },
      { tool: "Google Ads", path: ["Campaigns", "Campaigns", "Select campaign", "Settings", "AI Max"] }
    ],
    howto: [
      "When creating or editing an RSA, look for the AI suggestion panel and enter your landing page or a short description of the offer.",
      "Review the suggested headlines and descriptions, and add only the accurate ones to your ad.",
      "For campaign-level generation, open campaign Settings and turn on text customisation in the AI Max section.",
      "Add text guidelines: term exclusions for words to avoid and messaging restrictions such as 'no discount claims'.",
      "Remove any generated asset you dislike from the asset report."
    ],
    results: {
      label: "Find AI-written assets",
      steps: [
        "Open Campaigns › Assets and look for 'Google AI' in the Added by column to see generated text.",
        "Open 'View asset details' under an ad to see performance of each asset."
      ]
    },
    tips: [
      "Generated assets do not count towards the 15-headline and 4-description limit.",
      "Always check AI copy for medical, pricing or guarantee claims that break policy or local law.",
      "Campaigns still on legacy automatically created assets were upgraded to AI Max from September 2026."
    ],
    lessons: ["4.3"]
  },
  {
    id: "assets-sitelinks-callouts",
    name: "Add sitelinks, callouts, structured snippets and images",
    cat: "Search campaigns, keywords and ads",
    aka: ["ad extensions", "extensions", "sitelinks", "callouts", "image assets"],
    what: "Assets (formerly ad extensions) add extra links, short selling points, lists and images to Search ads at account, campaign or ad group level.",
    why: "They make ads larger and more useful, raise click-through rate and contribute to Ad Rank at no extra cost.",
    where: [
      { tool: "Google Ads", path: ["Campaigns", "Assets", "+ Add asset"] }
    ],
    howto: [
      "Click Campaigns, then Assets in the left menu.",
      "Click the plus button and choose Sitelink, Callout, Structured snippet or Image.",
      "Choose the level to add it to: Account, Campaign or Ad group.",
      "For sitelinks, enter link text (25 characters), two description lines and the final URL; add at least four.",
      "For callouts, add short phrases of up to 25 characters such as 'Free delivery'.",
      "For images, upload or pick from your site; square and landscape images are both needed.",
      "Click Save."
    ],
    results: {
      label: "See asset performance",
      steps: [
        "On Campaigns › Assets, use the table view to see impressions, clicks and conversions per asset.",
        "Check the Status column for Approved, Limited or Disapproved."
      ]
    },
    tips: [
      "Lower-level assets override higher ones: ad group sitelinks replace campaign and account sitelinks.",
      "Google may show automatically created assets too; you can turn them off in Account-level automated assets.",
      "Assets do not show on every impression; Google chooses when they help."
    ],
    lessons: ["4.2"]
  },
  {
    id: "call-assets",
    name: "Add call assets and track calls",
    cat: "Search campaigns, keywords and ads",
    aka: ["call extensions", "call-only ads", "call ads", "phone number in ad", "call reporting"],
    what: "Call assets add a phone number or call button to Search ads. Creating call-only ads ended in February 2026 and existing ones stop serving in February 2027, so calls now come through RSAs with call assets.",
    why: "People can call straight from the ad, and call reporting counts those calls as conversions.",
    where: [
      { tool: "Google Ads", path: ["Campaigns", "Assets", "+ Add asset", "Call"] },
      { tool: "Google Ads", path: ["Admin", "Account settings", "Call reporting"] }
    ],
    howto: [
      "Go to Campaigns › Assets, click the plus button and choose Call.",
      "Choose the level, select the country and enter the phone number.",
      "Set an asset schedule if calls should only show during opening hours.",
      "Click Save.",
      "In Admin › Account settings, open Call reporting and switch it On so Google forwarding numbers track calls.",
      "Create a 'Calls from ads' conversion action in Goals › Conversions with a minimum call length, such as 60 seconds."
    ],
    results: {
      label: "See calls from ads",
      steps: [
        "On Campaigns, Ads or Keywords tables, click the Columns icon, open Call details and add Phone calls and Phone impressions.",
        "Use the search bar to open the Call details report for start time, duration, status and caller area code."
      ]
    },
    tips: [
      "Replace call-only ads now; they stop serving in February 2027.",
      "Call recording is limited to callers and businesses in the US and Canada.",
      "Count only calls above a set duration as conversions, or Smart Bidding will chase wrong numbers."
    ],
    lessons: ["4.7", "4.2"]
  },
  {
    id: "lead-form-assets",
    name: "Add a lead form asset and download the leads",
    cat: "Search campaigns, keywords and ads",
    aka: ["lead form extension", "lead forms", "lead gen form", "webhook"],
    what: "A lead form asset lets people submit their details in a Google-hosted form from your ad without visiting your site.",
    why: "It captures leads on mobile with little friction, and leads can go straight to your CRM via webhook.",
    where: [
      { tool: "Google Ads", path: ["Campaigns", "Assets", "+ Add asset", "Lead form"] },
      { tool: "Google Ads", path: ["Campaigns", "Assets", "Lead form", "Download leads"] }
    ],
    howto: [
      "Go to Campaigns › Assets, click the plus button and choose Lead form.",
      "Add a headline, business name, description and the questions you need, such as name, phone and email.",
      "Add your privacy policy URL and a submission message with a call to action.",
      "Under Lead delivery, add a webhook URL and key, then click 'Send test data' to check your CRM receives it.",
      "Choose whether the form favours more volume or more qualified leads, then save and attach it to the campaign."
    ],
    results: {
      label: "Get and check leads",
      steps: [
        "On Campaigns › Assets, find the lead form row and click the download icon to export a CSV or 'CSV for CRM'.",
        "Add Conversions to the assets table; a lead form submit conversion is created automatically."
      ]
    },
    tips: [
      "Download leads often; Google only keeps them for a limited period (stated as 30–60 days in help pages).",
      "Lead forms have restrictions for sensitive verticals, and you need Standard or Admin access to download leads.",
      "Upload lead quality back via offline conversions so bidding learns which leads are real."
    ],
    lessons: ["4.2", "7.2"]
  },
  {
    id: "location-assets",
    name: "Add location assets from Google Business Profile",
    cat: "Search campaigns, keywords and ads",
    aka: ["location extensions", "address in ad", "Google My Business", "GMB link"],
    what: "Location assets show your address, distance and map link on ads, pulled from a linked Google Business Profile.",
    why: "They help nearby customers find and visit you, and unlock store visit and directions metrics.",
    where: [
      { tool: "Google Ads", path: ["Campaigns", "Assets", "+ Add asset", "Location"] },
      { tool: "Google Ads", path: ["Tools", "Data manager", "Google Business Profile"] }
    ],
    howto: [
      "Make sure you are an owner or manager of the Business Profile and that locations are verified.",
      "Go to Campaigns › Assets, click the plus button and choose Location.",
      "Select 'Our locations' and choose Google Business Profile.",
      "Pick your profile from the list, or request access by entering the profile manager's email.",
      "Filter to specific locations if needed, then click Save."
    ],
    results: {
      label: "See location results",
      steps: [
        "On Campaigns › Assets, check the location asset row for impressions and clicks.",
        "Add Conversions columns such as Directions or Store visits where eligible."
      ]
    },
    tips: [
      "Changes in Business Profile can take 24–48 hours to appear in Google Ads.",
      "Closed or unverified locations will not show.",
      "You can use only one location asset source type per account."
    ],
    lessons: ["4.2", "6.8"]
  },
  {
    id: "asset-report",
    name: "See asset performance and combinations",
    cat: "Search campaigns, keywords and ads",
    aka: ["asset details", "combinations report", "headline performance", "asset report"],
    what: "Asset reporting shows how each headline, description and other asset performs, and which combinations Google served most.",
    why: "It tells you which messages to keep and which to replace, using real data instead of guesswork.",
    where: [
      { tool: "Google Ads", path: ["Campaigns", "Ads", "View asset details"] },
      { tool: "Google Ads", path: ["Campaigns", "Assets"] }
    ],
    howto: [
      "Click Ads in the left menu and find your responsive search ad.",
      "Click 'View asset details' under the ad name.",
      "Add columns for Impressions, Clicks, Conversions and Cost to compare assets.",
      "Check the Performance column for Low, Good or Best ratings.",
      "Click the Combinations tab to see which headline and description sets showed most.",
      "Replace Low-rated assets with new angles after enough data."
    ],
    results: {
      label: "Read the ratings",
      steps: [
        "Ratings need about 2,000 impressions in the 'Google Search: Top' segment over 30 days; new assets show 'Learning'.",
        "Full asset statistics are available for dates from 5 June 2025 onwards."
      ]
    },
    tips: [
      "Combinations do not prove a static version of that ad would perform the same.",
      "Compare assets within the same ad, not across ads.",
      "Low ratings are relative; a Low asset might still convert well."
    ],
    lessons: ["4.2", "4.1"]
  },
  {
    id: "quality-score-columns",
    name: "Add Quality Score columns",
    cat: "Search campaigns, keywords and ads",
    aka: ["QS", "expected CTR", "ad relevance", "landing page experience"],
    what: "Quality Score is a 1–10 keyword diagnostic made of three components: expected CTR, ad relevance and landing page experience.",
    why: "It shows which keywords have weak ads or landing pages, so you can fix the cause of high CPCs.",
    where: [
      { tool: "Google Ads", path: ["Campaigns", "Audiences, keywords and content", "Search keywords", "Columns", "Quality Score"] }
    ],
    howto: [
      "Open Audiences, keywords and content › Search keywords.",
      "Click the Columns icon above the table and choose Modify columns.",
      "Open the Quality Score section.",
      "Tick Quality Score, Exp. CTR, Ad relevance and Landing page exp.; add the '(hist.)' versions for trends.",
      "Click Apply."
    ],
    results: {
      label: "Read the scores",
      steps: [
        "Each component shows Above average, Average or Below average.",
        "Segment by Day with the '(hist.)' columns to see past values."
      ]
    },
    tips: [
      "A dash means not enough exact searches to score the keyword.",
      "Quality Score is a diagnostic, not an auction input.",
      "Fix Below average components first."
    ],
    lessons: ["4.5"]
  },
  {
    id: "ad-schedule",
    name: "Set an ad schedule (dayparting)",
    cat: "Search campaigns, keywords and ads",
    aka: ["dayparting", "ad scheduling", "hours of day", "day of week", "schedule bid adjustment"],
    what: "An ad schedule sets which days and hours a campaign's ads can show, in the account's time zone. Campaigns run 'All day' by default.",
    why: "It stops spend when nobody can answer calls or leads, and the same page shows which hours and days actually convert.",
    where: [
      { tool: "Google Ads", path: ["Campaigns", "Insights and reports", "When and where ads showed", "Ad schedule"] },
      { tool: "Google Ads", path: ["Search bar", "Type 'Ad schedule'"] }
    ],
    howto: [
      "Open the campaign, then go to the Ad schedule page; if you cannot see it, type 'Ad schedule' in the search bar at the top.",
      "Click the pencil or plus button to edit the schedule for that campaign.",
      "Choose a day or 'All days', then set the start and end times.",
      "Click 'Add' to create more time blocks; you can have up to six per day.",
      "Click Save.",
      "Optionally set a bid adjustment on a time block if you use Manual CPC or Enhanced bidding."
    ],
    results: {
      label: "See hour-of-day results",
      steps: [
        "On the Ad schedule page, switch the chart between 'Day and hour', 'Day' and 'Hour'.",
        "Change the chart metric from Clicks to Conversions, Cost or Cost/conv. to find weak hours.",
        "Use a 60–90 day date range so each hour has enough data before you cut it."
      ]
    },
    tips: [
      "Schedules follow the account time zone, which cannot be changed after the account is created.",
      "Smart Bidding already adjusts bids by time of day and ignores schedule bid adjustments; use schedules only for real business hours.",
      "Cutting hours concentrates the daily budget into fewer hours, which can raise CPCs."
    ],
    lessons: ["4.4", "10.2"]
  },
  {
    id: "location-targeting",
    name: "Set location targeting, radius and Presence options",
    cat: "Search campaigns, keywords and ads",
    aka: ["geo targeting", "radius targeting", "presence or interest", "location options", "geographic report"],
    what: "Location targeting sets where ads can show, by country, region, city, postcode or a radius around a point. Location options decide whether Google targets people physically there or also people interested in the area.",
    why: "Choosing 'Presence' stops a local business paying for clicks from people elsewhere who merely searched about your area.",
    where: [
      { tool: "Google Ads", path: ["Campaigns", "Select campaign", "Settings", "Locations"] },
      { tool: "Google Ads", path: ["Campaigns", "Insights and reports", "When and where ads showed", "Locations"] }
    ],
    howto: [
      "Open the campaign's Settings and expand Locations.",
      "Select 'Enter another location' and type a country, city or postcode, then click Target or Exclude.",
      "For a radius, click 'Advanced search', choose Radius, enter an address and distance, then click Save.",
      "Expand 'Location options' and choose 'Presence: People in or regularly in your included locations'.",
      "Leave exclusions on Presence so people physically in excluded areas never see ads.",
      "Click Save."
    ],
    results: {
      label: "See where clicks came from",
      steps: [
        "Open the Locations page to see performance for each targeted location, with bid adjustments.",
        "Switch the report to 'Matched locations' or 'User locations' to see where people actually were, then add or exclude areas.",
        "If the page is hard to find, type 'Locations' in the search bar."
      ]
    },
    tips: [
      "New campaigns default to 'Presence or interest'; check this on every campaign.",
      "The minimum radius is 1 km, and very small areas may serve only occasionally.",
      "Overlapping radius and city targets are fine; Google counts each user once."
    ],
    lessons: ["9.3", "4.4"]
  },
  {
    id: "campaign-settings-networks",
    name: "Set networks, languages and devices",
    cat: "Search campaigns, keywords and ads",
    aka: ["search partners", "display expansion", "display select", "language targeting", "device bid adjustment"],
    what: "Campaign settings control whether Search ads also run on Google search partner sites and the Display Network, plus device bid adjustments. Language targeting was removed from Search campaigns in late September 2026.",
    why: "Keeping Search on Google Search, and checking device results, stops budget leaking to lower-quality traffic.",
    where: [
      { tool: "Google Ads", path: ["Campaigns", "Select campaign", "Settings", "Networks"] },
      { tool: "Google Ads", path: ["Campaigns", "Insights and reports", "When and where ads showed", "Devices"] }
    ],
    howto: [
      "Open the campaign's Settings and expand Networks.",
      "Untick 'Include Google Display Network' for a pure Search campaign.",
      "Untick 'Include Google search partners' if partner traffic converts poorly or you want a clean test.",
      "Click Save.",
      "Open the Devices page, click the bid adjustment cell for Mobile, Computers or Tablets, and set a percentage or -100% to exclude.",
      "Write ads and landing pages in the language your customers search in, since Google now matches Search ads by ad language."
    ],
    results: {
      label: "Compare network and device results",
      steps: [
        "On Campaigns › Campaigns, click Segment › Network (with search partners) to split Google Search, partners and Display.",
        "Open the Devices page to compare conversions and cost per conversion by device."
      ]
    },
    tips: [
      "Display Network is ticked by default when you create a Search campaign.",
      "Smart Bidding ignores device adjustments except -100%.",
      "Performance Max language settings no longer apply to its Search traffic either; they still apply to other channels."
    ],
    lessons: ["4.4"]
  },
  {
    id: "ad-customisers",
    name: "Use ad customisers, countdowns and location insertion",
    cat: "Search campaigns, keywords and ads",
    aka: ["ad customizers", "countdown customiser", "location insertion", "keyword insertion", "IF function"],
    what: "Ad customisers insert changing text into responsive search ads: a countdown to a date, the searcher's city or country, the keyword, or values from a customiser attribute such as price.",
    why: "They make one ad feel written for each search or deadline, which can lift click-through rate without writing dozens of versions.",
    where: [
      { tool: "Google Ads", path: ["Campaigns", "Ads", "+ Responsive search ad"] },
      { tool: "Google Ads", path: ["Search bar", "Type 'Business data'", "Ad customiser attributes"] }
    ],
    howto: [
      "Start or edit a responsive search ad and click in a headline or description.",
      "Type an opening curly bracket to open the menu, then choose Countdown, Location insertion, Keyword insertion or Ad customiser.",
      "For a countdown, set the end date and time and how many days before it should start showing (default 5).",
      "For location insertion, choose City, State or Country and enter default text, such as 'Your area'.",
      "For attribute customisers, create the attribute first (search 'Business data' in the top search bar), then set values at account, campaign or ad group level.",
      "Click Save ad."
    ],
    results: {
      label: "Check the inserted text",
      steps: [
        "Use the ad preview while editing to see how inserted text looks.",
        "Click 'View asset details' under the ad to see how assets containing customisers perform."
      ]
    },
    tips: [
      "Google Help says IF functions are not supported in responsive search ads; use customiser attributes instead.",
      "Keep at least three headlines without a countdown, as countdown assets stop showing after the end date.",
      "If inserted text is too long, Google uses your default text, so keep defaults within character limits."
    ],
    lessons: ["4.3"]
  }
]);
