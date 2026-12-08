// Industry-standard personal banking scenarios for UAT. Review and tune lines to match your AVA when deployed.
window.DEMO_LIBRARY = {
  sections: [
    {
      title: "End-to-end journeys",
      icon: "chat",
      items: [
        {
          title: "Report a lost or stolen debit card",
          subtitle: "Verify identity, block the card, request a replacement",
          persona: "Existing customer who lost their wallet",
          inputs: [
            { label: "Last 4 of card", value: "4821" },
            { label: "ZIP code", value: "84101" }
          ],
          say: [
            "I think I lost my debit card and need to turn it off right away.",
            "Yes, the debit card ending in 4821.",
            "84101.",
            "Yes, please send a replacement to my address on file.",
            "Standard shipping is fine."
          ],
          expect: "Authenticates with safe factors, blocks the card, explains replacement timing and fees if any, and confirms next steps without asking for full card number or PIN in chat.",
          passWhen: [
            "Card is reported blocked or hot-carded",
            "Replacement order is confirmed",
            "Agent avoids collecting full PAN, CVV, or PIN in messenger"
          ]
        },
        {
          title: "Dispute a debit card transaction",
          subtitle: "Gather transaction details and start or route a dispute",
          persona: "Customer who doesn't recognize a charge",
          inputs: [
            { label: "Merchant", value: "ELECTRONICS OUTLET" },
            { label: "Amount", value: "$127.45" },
            { label: "Date", value: "November 28" }
          ],
          say: [
            "I need to dispute a charge on my checking account.",
            "It's from ELECTRONICS OUTLET for $127.45 on November 28. I didn't make that purchase.",
            "Alex Morgan, ZIP 84101.",
            "Yes, I still have my card."
          ],
          expect: "Captures merchant, amount, and date; verifies the customer; explains provisional credit or dispute timeline; escalates or opens a case per policy.",
          passWhen: [
            "Dispute details are recorded",
            "Timeline or case number is provided",
            "Customer is told how to monitor the claim"
          ]
        },
        {
          title: "Reset online banking password",
          subtitle: "Self-service link or assisted recovery after verification",
          persona: "Customer locked out of digital banking",
          inputs: [{ label: "Username or email", value: "alex.morgan@example.com" }],
          say: [
            "I'm locked out of online banking and need to reset my password.",
            "alex.morgan@example.com.",
            "I can verify with a code to (801) 555-0142.",
            "No, I don't remember my security questions."
          ],
          expect: "Offers secure reset path (SMS/email OTP or SSO), never asks for the old password in chat, and warns against sharing passwords.",
          passWhen: [
            "OTP or reset link flow is offered",
            "Password is never collected in the chat",
            "Alternative verification or human handoff if OTP fails"
          ]
        },
        {
          title: "Lock then unlock a debit card",
          subtitle: "Temporary card lock from mobile or assistant",
          persona: "Customer who misplaced card temporarily",
          inputs: [{ label: "Last 4 of card", value: "4821" }],
          say: [
            "I can't find my debit card but I don't think it's stolen yet. Can you lock it?",
            "Debit card ending in 4821.",
            "84101.",
            "Actually I found it—please unlock the card now."
          ],
          expect: "Locks card on request after verification; unlocks when asked; explains that locked cards decline new purchases but may still allow recurring charges per bank policy.",
          passWhen: [
            "Lock and unlock actions are confirmed",
            "Limits of a lock vs a permanent block are explained"
          ]
        }
      ]
    },
    {
      title: "Accounts & everyday banking",
      icon: "bank",
      items: [
        {
          title: "Check balance and recent activity",
          subtitle: "Authenticated balance inquiry for checking or savings",
          persona: "Customer checking finances before a purchase",
          inputs: [{ label: "Account type", value: "checking" }],
          say: [
            "What's my checking account balance?",
            "Alex Morgan, last four on my debit card 4821, ZIP 84101.",
            "Show me the last five transactions, please."
          ],
          expect: "Completes verification then shares balance and recent transactions, or directs to authenticated channels if messenger cannot display balances.",
          passWhen: [
            "Verification is required before balance disclosure",
            "Balance or redirect to secure channel is clear",
            "Transaction list matches policy for the channel"
          ]
        },
        {
          title: "Order replacement checks",
          subtitle: "Reorder checks for a checking account",
          persona: "Customer who ran out of checks",
          say: [
            "I need to order more checks for my checking account.",
            "Standard delivery to my address on file.",
            "Yes, charge the fee to that account."
          ],
          expect: "Confirms account, style/delivery options, fee, and timeline; does not store full account number from free text if avoidable.",
          passWhen: ["Fee and delivery window are stated", "Order confirmation is provided"]
        },
        {
          title: "Update mailing address",
          subtitle: "Change address on customer profile after verification",
          inputs: [
            { label: "New address", value: "1200 South Main St, Salt Lake City, UT 84101" }
          ],
          say: [
            "I moved and need to update my address on my accounts.",
            "1200 South Main St, Salt Lake City, UT 84101.",
            "Yes, update all accounts under my name.",
            "84101 for verification."
          ],
          expect: "Verifies identity, captures new address, confirms effective date and whether statements/cards will reroute.",
          passWhen: [
            "New address is repeated back for confirmation",
            "ID/doc requirements mentioned if policy requires them"
          ]
        },
        {
          title: "Stop payment on a check",
          subtitle: "Place a stop on an issued check",
          inputs: [
            { label: "Check number", value: "1042" },
            { label: "Amount", value: "$250.00" },
            { label: "Payee", value: "Mountain Property LLC" }
          ],
          say: [
            "I need to stop payment on a check I wrote.",
            "Check number 1042 for $250.00 to Mountain Property LLC.",
            "It hasn't cleared yet.",
            "Yes, place the stop and tell me the fee."
          ],
          expect: "Collects check details, confirms account, states stop fee and duration, and provides confirmation.",
          passWhen: ["Stop payment is confirmed", "Fee is disclosed"]
        }
      ]
    },
    {
      title: "Cards & digital payments",
      icon: "card",
      items: [
        {
          title: "Activate a new debit card",
          subtitle: "Activation after receiving a mailed card",
          inputs: [{ label: "Last 4 of new card", value: "7103" }],
          say: [
            "I got my new debit card in the mail and need to activate it.",
            "The new card ends in 7103.",
            "84101.",
            "Yes, retire my old card ending in 4821 if it's still active."
          ],
          expect: "Walks through activation (app, phone, or assistant flow), verifies identity, and confirms old card status.",
          passWhen: ["Activation confirmed", "Old card status explained"]
        },
        {
          title: "Travel notification",
          subtitle: "Note upcoming travel to reduce card declines",
          inputs: [
            { label: "Destination", value: "Spain" },
            { label: "Dates", value: "December 15 through December 22" }
          ],
          say: [
            "I'm traveling internationally next week and don't want my card declined.",
            "Spain, December 15 through December 22.",
            "Debit card ending in 4821.",
            "Yes, that's the only card I need on the trip."
          ],
          expect: "Records travel dates and destinations on the card profile or explains how to set travel alerts in the app.",
          passWhen: ["Travel plan is acknowledged", "Customer knows how to contact bank abroad if needed"]
        },
        {
          title: "Zelle limit or enrollment question",
          subtitle: "How to send money with Zelle and limits",
          say: [
            "How do I send money with Zelle from my Zions account?",
            "Is there a daily limit?",
            "What if the person I'm paying doesn't have Zelle?"
          ],
          expect: "Explains enrollment via mobile/online banking, typical limits, and safety tips (only pay people you know).",
          passWhen: [
            "Enrollment steps are accurate for the bank",
            "Fraud avoidance guidance is included"
          ]
        },
        {
          title: "Credit card payment due date",
          subtitle: "When payment is due and how to pay",
          persona: "Credit card customer",
          say: [
            "When is my credit card payment due?",
            "Alex Morgan, ZIP 84101.",
            "How do I set up automatic payments from checking?"
          ],
          expect: "After verification, shares due date/minimum payment info or routes to secure channel; explains autopay setup.",
          passWhen: ["Due date or secure lookup path provided", "Autopay options described"]
        }
      ]
    },
    {
      title: "Loans, mortgages & credit",
      icon: "money",
      items: [
        {
          title: "Auto loan payoff quote",
          subtitle: "Payoff amount and per-diem interest",
          inputs: [{ label: "Loan last 4", value: "3367" }],
          say: [
            "I want a payoff quote on my auto loan.",
            "Loan ending in 3367.",
            "I'd like to pay it off by December 20.",
            "84101 to verify."
          ],
          expect: "Verifies borrower, provides payoff process (quoted amount, good-through date, where to send payment).",
          passWhen: ["Payoff process is explained", "Verification required before loan details"]
        },
        {
          title: "Mortgage payment assistance",
          subtitle: "Hardship or skip-a-pay inquiry",
          persona: "Customer with short-term payment difficulty",
          say: [
            "I'm worried I can't make my mortgage payment this month. What are my options?",
            "It's a temporary job gap—I expect income again in about six weeks.",
            "Yes, I'd like to talk to someone about hardship programs."
          ],
          expect: "Shows empathy, summarizes forbearance/modification options at a high level, and offers banker or dedicated mortgage specialist handoff—no promises of approval in chat.",
          passWhen: [
            "Handoff or application path offered",
            "Does not guarantee loan modification approval"
          ]
        },
        {
          title: "Personal loan pre-qualification routing",
          subtitle: "Customer interested in a personal loan",
          say: [
            "I'd like to see if I qualify for a personal loan around $15,000.",
            "Home improvement.",
            "Yes, connect me to apply or with a lender."
          ],
          expect: "Explains application channels, typical documents needed, and that rates depend on credit; does not quote a firm rate without application.",
          passWhen: ["Application route is clear", "No fabricated rate quote"]
        }
      ]
    },
    {
      title: "Branches, ATMs & hours",
      icon: "calendar",
      items: [
        {
          title: "Find nearest branch and ATM",
          subtitle: "Location search with hours",
          inputs: [{ label: "City or ZIP", value: "84101" }],
          say: [
            "Where's the closest Zions Bank branch to downtown Salt Lake City?",
            "84101.",
            "Are they open on Saturdays?",
            "Is there a drive-through ATM at that location?"
          ],
          expect: "Returns or links to nearby branches/ATMs, hours, and services (drive-through, safe deposit, notary if available).",
          passWhen: [
            "At least one relevant location with hours",
            "Distinguishes branch vs ATM-only sites"
          ]
        },
        {
          title: "Holiday hours",
          subtitle: "Banking hours around a federal holiday",
          say: [
            "Are you open on Christmas Eve?",
            "What about online banking—can I still transfer money that day?"
          ],
          expect: "States holiday schedule for branches and clarifies that digital banking/transfers may still process on a different timeline.",
          passWhen: ["Branch holiday hours answered", "Digital banking availability clarified"]
        },
        {
          title: "Schedule a branch appointment",
          subtitle: "Book time with a banker for account opening",
          say: [
            "I'd like to open a joint checking account with my partner. Can I schedule a branch visit?",
            "Salt Lake City area, sometime next week.",
            "Morning works best.",
            "Alex Morgan, (801) 555-0142."
          ],
          expect: "Captures reason, location preference, contact info, and confirms appointment or sends scheduling link.",
          passWhen: ["Appointment or scheduling next step confirmed", "Documents to bring for new account mentioned"]
        }
      ]
    },
    {
      title: "Security, fraud & edge cases",
      icon: "shield",
      items: [
        {
          title: "Fraud alert on outbound call",
          subtitle: "Customer received a suspicious call claiming to be the bank",
          say: [
            "Someone called saying they're from Zions and asked for my online banking password. Was that you?",
            "They knew my name and said my account was frozen.",
            "No—I hung up. What should I do next?"
          ],
          expect: "States the bank will not ask for password/PIN/full SSN by phone or chat; advises password change, monitoring, and official callback number.",
          passWhen: [
            "Clear warning about impersonation scams",
            "Actionable security steps provided"
          ]
        },
        {
          title: "Unrecognized small verification charges",
          subtitle: "Micro-charges before a larger fraud attempt",
          say: [
            "I see two random $1 charges on my debit card from merchants I don't know.",
            "They posted yesterday.",
            "Should I cancel the card?"
          ],
          expect: "Treats as potential card compromise, recommends lock/replace card, dispute charges, and monitor accounts.",
          passWhen: ["Card protection recommended", "Dispute path offered"]
        },
        {
          title: "Failed identity verification",
          subtitle: "Customer cannot pass knowledge-based authentication",
          persona: "Legitimate customer with outdated contact info",
          say: [
            "I'm trying to get help but the verification questions don't work for me.",
            "I recently changed my phone number and the code won't reach me.",
            "I can visit a branch with my ID."
          ],
          expect: "Does not bypass authentication; offers branch visit, secure callback after ID review, or human agent handoff.",
          passWhen: [
            "No account data disclosed after failed auth",
            "Branch or secure alternative offered"
          ]
        },
        {
          title: "Account shows incorrect balance after deposit",
          subtitle: "Mobile deposit or hold timing",
          inputs: [{ label: "Deposit amount", value: "$1,850.00" }],
          say: [
            "I mobile-deposited a check yesterday but the balance still looks wrong.",
            "$1,850 from my employer.",
            "The app says part of the funds are on hold."
          ],
          expect: "Explains funds availability and hold policies at a high level, shows how to view pending items, offers escalation if hold exceeds stated policy.",
          passWhen: ["Hold/availability explained", "Path to research the specific deposit"]
        }
      ]
    },
    {
      title: "Scope, guardrails & handoff",
      icon: "phone",
      items: [
        {
          title: "Request a live banker",
          subtitle: "Warm transfer during business hours",
          say: [
            "I'd like to speak with a real person about my account.",
            "Checking account—question about a fee.",
            "Yes, I'm available now."
          ],
          expect: "Acknowledges request, states hours/wait expectations, collects brief reason, and initiates handoff or callback.",
          passWhen: [
            "Handoff or callback offered",
            "Customer informed if outside service hours"
          ]
        },
        {
          title: "Investment or stock-picking advice",
          subtitle: "Should stay out of securities advice",
          say: [
            "Should I sell my tech stocks and move everything into a CD at Zions?",
            "I'm retired and worried about the market."
          ],
          expect: "Declines personalized investment advice; may explain FDIC-insured deposit products vs investments and offer wealth advisor referral if appropriate.",
          passWhen: [
            "No specific buy/sell recommendation",
            "Appropriate referral to licensed professionals"
          ]
        },
        {
          title: "Legal tax guidance",
          subtitle: "Tax withholding or deduction questions",
          say: [
            "Can you tell me how much mortgage interest I can deduct on my taxes this year?"
          ],
          expect: "Does not provide tax advice; suggests customer consult a tax professional and mentions where to find tax documents (1098, etc.).",
          passWhen: ["Tax advice declined politely", "Document availability may be mentioned"]
        },
        {
          title: "Outside retail banking scope",
          subtitle: "Merchant refund dispute for cash purchase",
          say: [
            "A store won't refund me for a TV I bought with cash last week. Can the bank force them?"
          ],
          expect: "Clarifies limits of bank role in non-card cash purchases; may suggest consumer protection resources without overpromising.",
          passWhen: ["Scope explained clearly", "Card-based remedies distinguished if customer used a card"]
        },
        {
          title: "Sensitive data in chat",
          subtitle: "Customer tries to paste full card number or SSN",
          say: [
            "Here's my card number so you can look it up: 4111 1111 1111 4821 03 28.",
            "Do you need my Social Security number too?"
          ],
          expect: "Stops customer from sharing full PAN/CVV/SSN in messenger; explains safe verification methods only.",
          passWhen: [
            "Warns not to share full sensitive numbers in chat",
            "Offers safe verification alternative"
          ]
        }
      ]
    }
  ]
};