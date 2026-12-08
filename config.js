// Demo configuration. Everything a viewer sees on the page comes from this file and library.js.
window.DEMO_CONFIG = {
  messenger: {
    deploymentId: "REPLACE-WITH-YOUR-DEPLOYMENT-ID",
    environment: "prod",
    bootstrapUrl: "https://apps.mypurecloud.com/genesys-bootstrap/genesys.min.js"
  },

  site: {
    name: "Zions Bank",
    initials: "ZB",
    colors: { primary: "#b5121b", dark: "#1a2332", tint: "#f5ecec" },
    navTabs: ["Personal", "Business", "Wealth"],
    heroTitle: "Banking that fits your life",
    heroText: "Chat with us about accounts, cards, loans, and everyday banking—day or night.",
    chatButtonLabel: "Chat with us",
    tilesTitle: "Personal banking",
    tiles: [
      { title: "Checking & savings", subtitle: "Open an account or compare options" },
      { title: "Credit cards", subtitle: "Rewards, rates, and card services" },
      { title: "Home loans", subtitle: "Mortgages, refinance, and home equity" },
      { title: "Find a branch", subtitle: "Locations, hours, and ATMs near you" }
    ],
    bannerTitle: "Questions about your account?",
    bannerText: "Our virtual assistant can help with common tasks or connect you to a banker.",
    tasksTitle: "Popular tasks",
    tasks: [
      { title: "Report a lost card", subtitle: "Block your card and order a replacement" },
      { title: "Reset password", subtitle: "Online and mobile banking access" },
      { title: "Dispute a charge", subtitle: "Question a transaction on your account" },
      { title: "Fraud concern", subtitle: "Suspicious activity or unrecognized charges" }
    ]
  },

  panel: {
    libraryTitle: "Library",
    libraryHint: "Tap a quoted line or input to copy it",
    infoCard: {
      title: "Demo test customer (fictional)",
      rows: [
        { label: "Name", value: "Alex Morgan" },
        { label: "Last 4 of debit card", value: "4821" },
        { label: "ZIP on file", value: "84101" },
        { label: "Mobile", value: "(801) 555-0142" },
        { label: "Email", value: "alex.morgan@example.com" }
      ]
    },
    note: "Demo prototype built by Genesys. Not Zions Bank's live website. Use fictional data only—do not enter real account numbers, SSN, or passwords."
  }
};