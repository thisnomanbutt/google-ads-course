/* Google Ads feature guides, part 4: Shopping, PMax, video and local. Checked December 2026. */
window.FEATURES = (window.FEATURES || []).concat([
  {
    id: "merchant-center-setup",
    name: "Set up Merchant Center and link it to Google Ads",
    cat: "Shopping, PMax, video and local",
    aka: ["Merchant Center Next", "GMC", "link Merchant Center", "verify website", "claim website"],
    what: "Merchant Center is where your product data lives. Merchant Center Next replaced the classic interface for all accounts in 2024; Shopping ads and retail Performance Max read products from it once it is linked to Google Ads.",
    why: "Without a verified, claimed website and a link to Google Ads, you cannot run Shopping ads or show products in Performance Max.",
    where: [
      { tool: "Merchant Center", path: ["Settings (gear icon)", "Business info", "Online store"] },
      { tool: "Merchant Center", path: ["Settings (gear icon)", "Apps and services", "Google Ads"] },
      { tool: "Google Ads", path: ["Tools", "Data manager", "Google Merchant Center", "Manage and link"] }
    ],
    howto: [
      "Go to merchants.google.com, sign in with the business Google account and follow the onboarding to enter your business details and online store URL.",
      "Confirm your online store when prompted; Merchant Center often verifies and claims the site automatically, otherwise use the HTML tag, file upload, Google Analytics or Tag Manager method.",
      "Add your shipping and returns policies under Settings so products are not disapproved later.",
      "In Google Ads, open Tools, then Data manager, find Google Merchant Center and click Manage and link.",
      "Choose the Merchant Center account and send the link request, or approve the request sent from Merchant Center.",
      "If one user is admin on both accounts, link directly without waiting for an approval."
    ],
    results: { label: "Check the link is active", steps: ["In Google Ads, open Tools, then Data manager, and check Google Merchant Center shows the account as linked.", "In Merchant Center, the Google Ads account should show as linked in the apps and services area.", "If labels differ in your account, type 'Merchant Center' into the Google Ads search bar."] },
    tips: ["Only one Merchant Center account can claim a domain; changing the website URL loses the existing claim.", "Google Ads manager accounts cannot be linked to Merchant Center; link the client account.", "One Merchant Center account can link to up to 100 Google Ads accounts."],
    lessons: ["2.2", "6.1"]
  },
  {
    id: "product-feed",
    name: "Add products and fix product issues in Merchant Center",
    cat: "Shopping, PMax, video and local",
    aka: ["product feed", "data source", "supplemental feed", "product diagnostics", "disapproved products"],
    what: "Products reach Merchant Center through data sources (the new name for feeds): a Google Sheet or file, a website crawl, an e-commerce platform app, or the Content API / Merchant API. Problems appear in the Needs attention tab, which replaced the old Diagnostics page.",
    why: "Clean, approved product data is what Shopping and Performance Max bid on; disapproved or limited products simply do not show.",
    where: [
      { tool: "Merchant Center", path: ["Products", "All products", "Add products"] },
      { tool: "Merchant Center", path: ["Settings (gear icon)", "Data sources"] },
      { tool: "Merchant Center", path: ["Products", "Needs attention"] },
      { tool: "Google Ads", path: ["Search bar", "Product diagnostics"] }
    ],
    howto: [
      "Open Products, then All products, and click Add products.",
      "Choose a method: add from your website, connect a platform such as Shopify or WooCommerce, upload a file or Google Sheet, or use the API.",
      "For a file or Sheet, set a fetch schedule so prices and stock update at least daily.",
      "Include the required attributes: id, title, description, link, image link, price, availability, condition, brand and GTIN where one exists.",
      "Use a supplemental data source under Settings, then Data sources, to add custom labels or fix titles without touching the main file.",
      "Open Products, then Needs attention, click each issue and follow the suggested fix."
    ],
    results: { label: "Check product status", steps: ["Products, then Needs attention lists every issue with the number of affected products.", "Click View history on that page to see the approved / limited / not approved trend over time.", "Settings, then Data sources shows when each source was last processed and any file errors.", "In Google Ads, search 'Product diagnostics' to see which products can serve in your campaigns."] },
    tips: ["Data source processing only checks file-level errors; product-level policy issues appear only in Needs attention.", "Price and availability must match the landing page exactly or products get disapproved.", "Healthcare products such as prescription drugs are restricted and need certification in many countries."],
    lessons: ["6.1"]
  },
  {
    id: "shopping-campaign",
    name: "Create a Standard Shopping campaign",
    cat: "Shopping, PMax, video and local",
    aka: ["Google Shopping campaign", "PLA", "product listing ads", "product groups"],
    what: "A Standard Shopping campaign shows product ads from your Merchant Center feed on Search and the Shopping tab. You control bids through product groups built from feed attributes.",
    why: "It gives more control than Performance Max: you see search terms, add negatives and set bids per product group.",
    where: [
      { tool: "Google Ads", path: ["Create", "Campaign", "Sales", "Shopping", "Standard Shopping campaign"] },
      { tool: "Google Ads", path: ["Campaigns", "Audiences, keywords and content", "Product groups"] }
    ],
    howto: [
      "Link Merchant Center first; click Create, then Campaign, pick the Sales objective (or no goal) and choose Shopping.",
      "Select the Merchant Center account and country of sale, then choose Standard Shopping campaign.",
      "Set bidding, budget, networks, locations and campaign priority (Low, Medium or High).",
      "Use the inventory filter in settings if the campaign should advertise only some products.",
      "Create the ad group; it starts with one product group called 'All products'.",
      "Open Product groups, click the plus beside 'All products' and subdivide by brand, category, product type, item ID or custom label.",
      "Set a separate bid for each subdivision and exclude groups you do not want to advertise."
    ],
    results: { label: "See product performance", steps: ["Open Product groups to see clicks, cost and conversions for each group.", "Use Campaigns, then Insights and reports, then Search terms to see the queries and add negatives.", "Type 'Products' in the search bar for item-level performance."] },
    tips: ["The linked Merchant Center account cannot be changed after the campaign is created.", "From 2026 local inventory ads run by default in Shopping campaigns; check the channel setting if you want online-only.", "Product groups can only split by attributes in your feed, so add custom labels (for margin, bestsellers) before you need them."],
    lessons: ["6.9", "6.1"]
  },
  {
    id: "pmax-create",
    name: "Create a Performance Max campaign",
    cat: "Shopping, PMax, video and local",
    aka: ["PMax", "Performance Max", "P Max"],
    what: "Performance Max is a goal-based campaign that serves across Search, Shopping, YouTube, Display, Discover, Gmail and Maps from one budget, using your assets, feed and conversion goals.",
    why: "One campaign reaches every Google channel and Smart Bidding finds conversions wherever they are cheapest.",
    where: [
      { tool: "Google Ads", path: ["Create", "Campaign", "Sales or Leads", "Performance Max"] },
      { tool: "Google Ads Editor", path: ["Campaigns", "Add campaign", "Performance Max"] }
    ],
    howto: [
      "Click Create, then Campaign, and choose Sales, Leads or Local store visits as the objective.",
      "Check the conversion goals listed; remove any that are not real business outcomes.",
      "Choose Performance Max as the campaign type, name it and, for retail, select your Merchant Center account.",
      "Set the budget and bidding: Conversions or Conversion value, with an optional target CPA or target ROAS.",
      "Under Campaign settings, set locations, languages and More settings such as brand exclusions and Final URL expansion.",
      "Build at least one asset group with text, images, logos and video, plus audience signals and search themes.",
      "Review the summary, fix any warnings and click Publish campaign."
    ],
    results: { label: "Check it is serving", steps: ["On Campaigns, check the status column shows Eligible or Learning rather than Limited or Not eligible.", "Open the campaign and check the asset group Ad strength.", "Use the channel performance report to see where spend is going."] },
    tips: ["Allow about 6 weeks before judging; the learning phase resets after big budget or target changes.", "Without brand exclusions PMax can take credit for brand searches you would get anyway.", "Healthcare advertisers: audience signals cannot use sensitive health categories under personalised advertising policy."],
    lessons: ["6.2", "6.3"]
  },
  {
    id: "pmax-asset-groups",
    name: "Set up PMax asset groups, audience signals and search themes",
    cat: "Shopping, PMax, video and local",
    aka: ["asset group", "audience signal", "search themes", "PMax assets"],
    what: "An asset group is a bundle of headlines, descriptions, images, logos and videos around one theme. Audience signals and search themes tell Google who and what to start with; they guide but do not restrict targeting.",
    why: "Well-themed asset groups give more relevant ads, and good signals shorten the learning phase.",
    where: [
      { tool: "Google Ads", path: ["Campaigns", "Assets", "Asset groups"] },
      { tool: "Google Ads", path: ["Tools", "Shared library", "Audience manager"] }
    ],
    howto: [
      "Open the Performance Max campaign, go to Asset groups and click the plus button to add one.",
      "Enter the final URL, then add headlines, long headlines, descriptions, images, logos and at least one video.",
      "Under Audience signal, add your customer lists and website visitors first, then custom segments built from search terms or competitor URLs.",
      "Add search themes: the topics or phrases customers search for on this theme.",
      "For retail, set the listing group so the asset group only uses the matching products.",
      "Save, then repeat for each product category or service line."
    ],
    results: { label: "See asset group results", steps: ["Open Asset groups to see conversions, cost and Ad strength per group.", "Click into an asset group and view asset details for each asset's performance.", "Use Insights and reports, then Search terms, to see whether queries matched your search themes."] },
    tips: ["Search themes are limited per asset group (currently up to 50).", "Customer Match lists in signals need consent and a list that meets minimum size before they help.", "Do not split asset groups so thinly that each gets too little data."],
    lessons: ["6.2", "6.7"]
  },
  {
    id: "pmax-controls",
    name: "Control Performance Max: brand exclusions, negatives, URL expansion",
    cat: "Shopping, PMax, video and local",
    aka: ["PMax negative keywords", "brand list", "brand exclusions", "Final URL expansion", "listing groups"],
    what: "Performance Max now accepts campaign-level negative keywords and negative keyword lists, brand exclusions via brand lists, Final URL expansion settings, URL exclusions and listing groups to control which products serve.",
    why: "These stop PMax spending on your own brand, irrelevant queries, the wrong pages or products you do not want to push.",
    where: [
      { tool: "Google Ads", path: ["Campaigns", "Settings", "Brand exclusions"] },
      { tool: "Google Ads", path: ["Campaigns", "Settings", "Negative keywords"] },
      { tool: "Google Ads", path: ["Tools", "Shared library", "Brand lists"] },
      { tool: "Google Ads", path: ["Tools", "Content suitability", "Advanced settings", "Excluded placements"] }
    ],
    howto: [
      "Create a brand list in Tools, then Shared library, then Brand lists, and add your own brand names.",
      "In the PMax campaign Settings, open Brand exclusions and apply the brand list.",
      "In Settings, open Negative keywords, add terms or apply a negative keyword list; they apply to Search and Shopping inventory only.",
      "Open Final URL expansion and turn it off, or keep it on and add URL exclusions or a page feed.",
      "In each asset group, edit Listing groups to include or exclude products by brand, category, item ID or custom label.",
      "Add account-level placement exclusions in Tools, then Content suitability, to keep ads off unwanted sites and apps."
    ],
    results: { label: "Check the controls work", steps: ["Use Insights and reports, then Search terms, to check brand and unwanted queries have gone.", "Open the channel performance report to confirm spend shifts after changes.", "Search 'Landing pages' in the search bar to see which URLs PMax sent traffic to."] },
    tips: ["Google prefers brand exclusions to negatives for brand terms, as they also catch misspellings.", "There is no hard switch to remove Display or YouTube from PMax; Google is testing channel weighting controls, so check your settings rather than assuming.", "Hotel campaigns in PMax do not support negatives or brand exclusions."],
    lessons: ["6.3"]
  },
  {
    id: "pmax-reporting",
    name: "Read Performance Max reports",
    cat: "Shopping, PMax, video and local",
    aka: ["channel performance report", "PMax search terms", "search terms insights", "asset group report", "PMax insights"],
    what: "Performance Max reporting now includes a channel performance report (spend and results by Search, YouTube, Display, Discover, Gmail, Maps), a full search terms report, search terms insights and asset-level results.",
    why: "You can see where the money went and which queries and assets drive results, instead of treating PMax as a black box.",
    where: [
      { tool: "Google Ads", path: ["Campaigns", "Insights and reports", "Channel performance"] },
      { tool: "Google Ads", path: ["Campaigns", "Insights and reports", "Search terms"] },
      { tool: "Google Ads", path: ["Campaigns", "Insights and reports", "Insights"] },
      { tool: "Google Ads", path: ["Campaigns", "Assets", "Asset groups"] }
    ],
    howto: [
      "Select one Performance Max campaign in the campaign picker so reports show that campaign only.",
      "Open Insights and reports, then Channel performance, and review the summary, the channel-to-goals view and the distribution table.",
      "Check the status column for warnings such as a missing location asset for Maps.",
      "Open Search terms and choose the Performance Max search terms option to see individual queries.",
      "Open Insights for search terms insights grouped into categories, including whether queries came from your search themes.",
      "Open Asset groups and view asset details to replace low performers."
    ],
    results: { label: "Where each report sits", steps: ["Channel performance: Insights and reports, with the campaign selected.", "Search terms: Insights and reports, then Search terms; data goes back to March 2023.", "If a label differs in your account, type 'channel performance' or 'search terms' into the search bar."] },
    tips: ["Use the search terms report to find queries for new negatives and to check brand traffic share.", "Channel figures include view-through conversions from YouTube and Display; judge them against your attribution settings."],
    lessons: ["6.3"]
  },
  {
    id: "demand-gen-create",
    name: "Create a Demand Gen campaign (and move Display into it)",
    cat: "Shopping, PMax, video and local",
    aka: ["Demand Gen", "Discovery campaign", "Display campaign", "GDN", "upgrade Display to Demand Gen"],
    what: "Demand Gen runs image, video and carousel ads on YouTube (including Shorts), Discover, Gmail and the Google Display Network. It replaced Discovery campaigns, and in 2026 Google began folding standalone Display campaigns into it with a migration tool.",
    why: "It reaches people before they search, with ad-group level audiences and channel controls, and it is now the main home for Display inventory.",
    where: [
      { tool: "Google Ads", path: ["Create", "Campaign", "Demand Gen"] },
      { tool: "Google Ads", path: ["Campaigns", "Campaigns", "Edit", "Upgrade to Demand Gen"] }
    ],
    howto: [
      "Click Create, then Campaign, choose an objective such as Sales, Leads or Website traffic, then select Demand Gen.",
      "Pick the conversion goal and bidding (Maximise conversions, target CPA or clicks) and set a daily or total budget.",
      "In each ad group, choose the audience and set channels: all Google channels or selected ones such as YouTube, Discover, Gmail and Display.",
      "Create image, video or carousel ads with headlines, descriptions, logos and final URL.",
      "To move a Display campaign, tick it in the Campaigns list, open Edit and choose the Demand Gen upgrade option.",
      "Review the new campaign, named with '#2', then publish."
    ],
    results: { label: "Check delivery and results", steps: ["On the Campaigns page check status, conversions and cost.", "Use segment by channel or the channel performance report to see YouTube, Discover, Gmail and Display split.", "The menu label for the migration option has varied ('Upgrade' or 'Update'); look for Demand Gen under Edit."] },
    tips: ["Optimised targeting is on by default in Demand Gen, so your audiences act as suggestions unless you turn it off.", "Migrated campaigns cannot be switched back to Display; Google advises migrating no more than 100 at a time.", "Remarketing for healthcare topics is restricted under personalised advertising policy."],
    lessons: ["6.4", "6.6"]
  },
  {
    id: "youtube-link",
    name: "Link a YouTube channel to Google Ads",
    cat: "Shopping, PMax, video and local",
    aka: ["YouTube link", "connect YouTube", "YouTube channel linking"],
    what: "Linking a YouTube channel to Google Ads lets you use its videos in ads, build audiences from channel viewers and see organic view data next to ads.",
    why: "You can remarket to people who watched your videos and measure earned actions such as subscribes after an ad view.",
    where: [
      { tool: "Google Ads", path: ["Tools", "Data manager", "YouTube", "Manage and link"] },
      { tool: "YouTube", path: ["YouTube Studio", "Settings", "Channel", "Advanced settings", "Link account"] }
    ],
    howto: [
      "Make sure you have admin access to the Google Ads account.",
      "In Google Ads, open Tools, then Data manager, click Connect product (or find YouTube) and choose YouTube.",
      "Search for the channel or paste its URL, choose the permissions and click Link.",
      "If you own the channel with the same login, the link is immediate; otherwise the channel owner approves it in YouTube Studio.",
      "Alternatively, start in YouTube Studio under Settings, then Channel, then Advanced settings, enter the Google Ads customer ID and let the Ads admin approve."
    ],
    results: { label: "Check the link", steps: ["In Data manager, open YouTube to see linked channels and pending requests.", "In Audience manager, check that YouTube user segments are available.", "Type 'Data manager' in the search bar if the Tools menu looks different."] },
    tips: ["You can link up to 10,000 channels to one Google Ads account.", "Unlinking stops new viewer data flowing into YouTube audience lists."],
    lessons: ["6.5", "2.2"]
  },
  {
    id: "video-campaign",
    name: "Create a YouTube video campaign",
    cat: "Shopping, PMax, video and local",
    aka: ["YouTube ads", "TrueView", "video reach", "bumper ads", "Shorts ads"],
    what: "A Video campaign runs ads on YouTube and Google video partners. Subtypes include Video views (formerly the views campaign, buying TrueView views), Video reach (efficient reach, non-skippable or target frequency) and conversion-focused options.",
    why: "Video builds awareness and consideration cheaply and feeds remarketing audiences for later campaigns.",
    where: [
      { tool: "Google Ads", path: ["Create", "Campaign", "Video"] },
      { tool: "Google Ads", path: ["Campaigns", "Ads", "Videos"] }
    ],
    howto: [
      "Click Create, then Campaign, choose an objective (or no goal) and select Video.",
      "Pick the subtype: Video views, Efficient reach, Non-skippable reach or Target frequency.",
      "Set budget, bidding (target CPV, target CPM or conversion bidding), locations and languages.",
      "Choose audiences and, if needed, topics or placements for the ad group.",
      "Add the YouTube video URL; formats include skippable in-stream, in-feed, Shorts (vertical), bumper (up to 6 seconds) and non-skippable (up to 15 seconds).",
      "Add the final URL, call to action and headline, then click Create campaign."
    ],
    results: { label: "See video results", steps: ["On the campaign, add the TrueView views, view rate and earned actions columns.", "Open Ads, then Videos, to compare each video.", "Use the Where ads showed report to see which channels and videos ran your ads."] },
    tips: ["Upload videos to YouTube first; they can be unlisted.", "Since October 2025 the 'Views' metric is called 'TrueView views'.", "Efficient reach and Non-skippable reach serve on Google TV by default."],
    lessons: ["6.5"]
  },
  {
    id: "display-placements",
    name: "See where ads showed and exclude placements",
    cat: "Shopping, PMax, video and local",
    aka: ["placement report", "placement exclusions", "content exclusions", "content suitability", "exclude apps"],
    what: "The 'Where ads showed' report lists the websites, apps, YouTube channels and videos that ran your ads. Exclusions block specific placements, content types or sensitive categories, at campaign or account level.",
    why: "Junk apps and low-quality sites can waste budget and bring fake clicks; excluding them protects spend and brand safety.",
    where: [
      { tool: "Google Ads", path: ["Campaigns", "Audiences, keywords and content", "Content", "Where ads showed"] },
      { tool: "Google Ads", path: ["Tools", "Content suitability", "Advanced settings", "Excluded placements"] },
      { tool: "Google Ads", path: ["Campaigns", "Audiences, keywords and content", "Content", "Exclusions"] }
    ],
    howto: [
      "Open Where ads showed for the campaign and sort by cost or conversions.",
      "Tick placements that spend without results and choose the option to exclude them.",
      "For account-wide blocks, open Tools, then Content suitability, then Advanced settings, then Excluded placements, and add URLs, app IDs or video IDs.",
      "In Content suitability, choose the inventory type and exclude sensitive content and content labels.",
      "Create a shared placement exclusion list and apply it to new campaigns.",
      "If menu names differ, type 'Where ads showed' or 'Content suitability' in the search bar."
    ],
    results: { label: "Check exclusions take effect", steps: ["Revisit Where ads showed after a week and confirm excluded placements no longer get impressions.", "Open the Content suitability report under Tools for account-level placement data."] },
    tips: ["Where ads showed does not include Performance Max or App campaign data; account-level exclusions still apply to PMax.", "You cannot exclude all of youtube.com.", "Excluding mobile app categories cuts many accidental clicks."],
    lessons: ["6.6", "8.5"]
  },
  {
    id: "app-campaign",
    name: "Create an App campaign",
    cat: "Shopping, PMax, video and local",
    aka: ["UAC", "app install ads", "App promotion", "ACi", "ACe"],
    what: "App campaigns promote an Android or iOS app across Search, Google Play, YouTube, Discover and the Display Network from your text, images and videos. Subtypes are App installs, App engagement and App pre-registration.",
    why: "One campaign finds users likely to install and take valuable in-app actions, bid automatically on install or in-app event cost.",
    where: [
      { tool: "Google Ads", path: ["Create", "Campaign", "App promotion"] },
      { tool: "Google Ads", path: ["Tools", "Data manager", "Google Play"] }
    ],
    howto: [
      "Publish the app on Google Play or the App Store and set up Firebase or a mobile measurement partner for conversions.",
      "Click Create, then Campaign, choose App promotion as the objective.",
      "Pick the subtype: App installs, App engagement or App pre-registration.",
      "Select the platform and search for your app, then click Continue.",
      "Set budget and bidding: installs, in-app actions with a target CPA, or value with target ROAS.",
      "Add up to the allowed number of headlines, descriptions, images and videos in the ad group, then publish."
    ],
    results: { label: "See installs and in-app actions", steps: ["Check Installs, In-app actions and Cost per install columns on the campaign.", "Open Assets to see each asset's performance rating.", "Confirm app conversions are recording in Goals, then Conversions, then Summary."] },
    tips: ["App engagement needs at least 50,000 installs and an audience list of app users.", "Optimising for in-app actions needs enough daily conversions; start with installs if volume is low."],
    lessons: ["9.4"]
  },
  {
    id: "lsa-setup",
    name: "Set up Local Services Ads",
    cat: "Shopping, PMax, video and local",
    aka: ["LSA", "Google Guaranteed", "Google Screened", "Google Verified", "pay per lead"],
    what: "Local Services Ads show service businesses at the top of Search and Maps and charge per valid lead. From August 2026 Google began moving them into Google Ads as Performance Max campaigns with pay-per-lead goals; US accounts move first and the rest in 2027. Google Verified replaced Google Guaranteed and Google Screened from October 2025.",
    why: "You pay for calls and messages, not clicks, and the Google Verified badge builds trust.",
    where: [
      { tool: "Local Services Ads", path: ["ads.google.com/local-services-ads", "Sign up"] },
      { tool: "Google Ads", path: ["Campaigns", "Settings"] }
    ],
    howto: [
      "Check that your country and business category are supported on the Local Services Ads site.",
      "Sign up or, if migrated, create the pay-per-lead campaign in Google Ads; connect your Google Business Profile.",
      "Enter services, service areas and working hours.",
      "Complete Google Verified checks: business registration, licence and insurance documents, and background checks where required.",
      "Set up billing in Google Ads and enter a weekly budget; migrated campaigns use automated bidding only.",
      "Ask past customers for Google reviews so the profile can rank."
    ],
    results: { label: "Check status and spend", steps: ["Unmigrated accounts: the LSA dashboard shows verification status, leads and spend.", "Migrated accounts: budget and targets sit under Campaigns, then Settings; the old dashboard is no longer available."] },
    tips: ["Download historical LSA reports before migration; performance reports do not carry over.", "A Google Ads account suspension also suspends Local Services Ads.", "Manual max cost-per-lead bidding is not available after migration."],
    lessons: ["6.8"]
  },
  {
    id: "lsa-leads",
    name: "Manage Local Services Ads leads and credits",
    cat: "Shopping, PMax, video and local",
    aka: ["lead inbox", "Lead Manager", "dispute lead", "lead credit", "LSA reviews"],
    what: "Leads (calls, messages and bookings) are managed in the LSA lead inbox or, after migration, in Lead Manager in Google Ads. Poor, duplicate or invalid leads are usually credited automatically; some can be disputed.",
    why: "Marking and disputing leads keeps you from paying for junk and helps Google send better ones.",
    where: [
      { tool: "Local Services Ads", path: ["Leads", "Lead inbox"] },
      { tool: "Google Ads", path: ["Goals", "Conversions", "Leads"] }
    ],
    howto: [
      "Open the lead inbox (or Lead Manager under Goals, then Conversions, then Leads if migrated).",
      "Answer or call back each lead, listen to call recordings and read messages.",
      "Mark each lead as booked, completed or archived so your reporting stays accurate.",
      "If a lead was spam, a wrong number or outside your services and no automatic credit appeared, use the dispute or credit option on that lead within 30 days.",
      "Ask happy customers for reviews from the reviews area or your Business Profile."
    ],
    results: { label: "Check leads and credits", steps: ["Lead Manager or the inbox shows lead status, charged or credited, and call details.", "Automatic credits appear on the account balance; check billing in Billing, then Transactions."] },
    tips: ["Disputes after 30 days are not considered and decisions are final.", "Automatic credits are not available for accounts in the EEA.", "Respond fast: response time affects ranking."],
    lessons: ["6.8"]
  },
  {
    id: "business-profile-link",
    name: "Link Google Business Profile for location assets",
    cat: "Shopping, PMax, video and local",
    aka: ["GBP", "Google My Business", "location extensions", "location assets", "Maps ads"],
    what: "Linking your Google Business Profile lets Google Ads show your address, distance and map pin as location assets and lets PMax serve on Maps.",
    why: "Location assets raise click and visit rates for local businesses and unlock store visit and Maps placements.",
    where: [
      { tool: "Google Ads", path: ["Tools", "Data manager", "Google Business Profile", "Manage and link"] },
      { tool: "Google Ads", path: ["Campaigns", "Assets", "Location"] },
      { tool: "Google Business Profile", path: ["Business Profile settings", "Managers"] }
    ],
    howto: [
      "Make sure your login is Owner or Manager on the Business Profile and admin on Google Ads.",
      "In Google Ads, open Tools, then Data manager, find Google Business Profile under connected products and click Manage and link.",
      "Choose the profile or business group, add filters if only some locations should be used, and click Link.",
      "Wait 24 to 48 hours for locations to sync.",
      "Open Campaigns, then Assets, and add the location asset at account or campaign level."
    ],
    results: { label: "Check location assets", steps: ["Open Assets and filter for Location to see status and performance.", "In PMax, the channel performance report flags a missing location asset for Maps."] },
    tips: ["Service-area businesses without a storefront cannot use location assets.", "If locations are missing, check store codes or unlink and relink; stats are kept."],
    lessons: ["6.8", "4.2"]
  },
  {
    id: "dsa-legacy",
    name: "Dynamic Search Ads in 2026 and the AI Max upgrade",
    cat: "Shopping, PMax, video and local",
    aka: ["DSA", "dynamic ads", "dynamic ad targets", "AI Max for Search"],
    what: "Dynamic Search Ads match searches to your website content and write headlines automatically. Google is replacing them with AI Max for Search campaigns: new DSA creation ends January 2027 and remaining DSA campaigns are upgraded automatically from February 2027 (moved from September 2026).",
    why: "Upgrading on your own terms lets you test AI Max against DSA and keep control of settings before the forced move.",
    where: [
      { tool: "Google Ads", path: ["Campaigns", "Campaigns", "Filter: Campaign type"] },
      { tool: "Google Ads", path: ["Campaigns", "Audiences, keywords and content", "Dynamic ad targets"] },
      { tool: "Google Ads", path: ["Campaigns", "Settings", "AI Max"] }
    ],
    howto: [
      "On Campaigns, filter by Search campaigns and look for DSA ad groups, or type 'Dynamic ad targets' in the search bar.",
      "Note which dynamic ad targets and page feeds convert before changing anything.",
      "Open the campaign settings and turn on AI Max, or use the upgrade prompt Google shows on DSA campaigns.",
      "Keep your page feed and URL inclusions so AI Max uses the same pages.",
      "Run an experiment comparing DSA and AI Max before the February 2027 deadline."
    ],
    results: { label: "Compare before and after", steps: ["Use Insights and reports, then Search terms, to check matched queries and landing pages.", "AI Max adds its own match type and landing page columns in search terms reporting."] },
    tips: ["Automatically created assets and campaign-level broad match were moved into AI Max from September 2026.", "Dates have shifted once already; check Google's announcement page for the latest."],
    lessons: ["9.2"]
  },
  {
    id: "page-feeds",
    name: "Add a page feed for AI Max, DSA or PMax",
    cat: "Shopping, PMax, video and local",
    aka: ["page feed", "business data", "URL feed", "custom label"],
    what: "A page feed is a list of landing page URLs, with optional custom labels, that tells AI Max, Dynamic Search Ads and Performance Max which pages to use.",
    why: "It keeps traffic on pages that convert and lets you group pages by label for targeting or exclusions.",
    where: [
      { tool: "Google Ads", path: ["Tools", "Business data", "+", "Page feed"] },
      { tool: "Google Ads", path: ["Campaigns", "Settings", "Page feeds"] }
    ],
    howto: [
      "Build a spreadsheet with a 'Page URL' column and an optional 'Custom label' column, separating labels with semicolons.",
      "Open Tools, then Business data, click the plus button and choose Page feed.",
      "Name the feed, upload the file or connect a Google Sheet, and click Apply.",
      "In the campaign settings, attach the page feed to the AI Max, DSA or Performance Max campaign.",
      "Target or exclude groups of pages by custom label at ad group or asset group level.",
      "If Business data is not visible, type 'Business data' in the search bar."
    ],
    results: { label: "Check the feed is used", steps: ["Business data shows the feed status and any row errors.", "Use the search terms and landing pages reports to confirm traffic lands on feed URLs."] },
    tips: ["Every URL must return a live 200 page.", "New or edited feeds take about 2 to 14 days to be crawled."],
    lessons: ["9.2"]
  }
]);
