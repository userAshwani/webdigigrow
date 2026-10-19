# Google Business Profile Playbook — WebDigiGrow

What to do **outside the website** so your Google Business Profile starts
bringing in calls and ranks for the services you actually offer.

Everything marked 📋 is ready to copy and paste. Anywhere you see `[ ... ]`,
that's something only you can fill in — I don't have access to your Google
account, so I can't see your current profile, its category, or its review
count.

**You're in a simpler spot than some businesses:** you only have one Google
Business Profile for WebDigiGrow, so none of the "two profiles competing
with each other" risk applies here. This is just about filling the one
profile in completely and keeping it active.

## ⚠️ Fix this first: your address doesn't match

Your live Google Business Profile shows:
> Deep Market, Wazirpur, Wazirpur Village, Ashok Vihar, New Delhi, Delhi, 110052

Your website currently shows:
> Shiv Market, Ashok Vihar, New Delhi 110052

One of these is wrong. Google treats an inconsistent address as a trust
problem, and it affects whether customers can actually find your office.
Confirm which is correct, then either:
- tell me, and I'll update `data/business.js` and every page that shows it, or
- fix it directly in your Google Business Profile if the website is the one that's right.

---

## 1. What I changed on the website (already live after the next deploy)

| Change | Why it helps |
|---|---|
| Homepage `<title>` is now **WebDigiGrow \| Website, App & CRM Development, SEO and Digital Marketing in Delhi** | Google matches a profile against the website's title and structured data. The old title led with "Healthcare Branding," which isn't one of your 7 real services. |
| Structured data (`data/structuredData.js`) now lists your real 7 services, full address with city/state, opening hours, and links to all your social profiles | One consistent identity across the website and your profile, in the format Google actually reads. |
| New single config file, `data/business.js` | Your name, address, phone, hours, social links and Google Maps URL all live in one place. Once you paste your real profile link in there, it updates the website, the structured data, and this playbook's links in one edit. |
| "Find us on Google" card on the Contact page, and a link in the footer on every page | Gives every visitor, and Google itself, a direct path to your profile. |
| `public/llms.txt` | Tells AI assistants (ChatGPT, Perplexity, Copilot) your name, contact details and services in one consistent block. |
| Footer email was showing `info@webdigigrow.com` twice by mistake | Now correctly shows both `info@webdigigrow.com` and `webdigigrowsol@gmail.com`. |

**One thing I need from you:** `data/business.js` has a blank `googleMapsUrl`
and placeholder opening hours. Section 3 below shows you exactly where to
get the real values and where to paste them.

---

## 2. Get your Google Business Profile link (2 minutes)

1. Search "WebDigiGrow" on Google, or open [Google Business Profile Manager](https://business.google.com/).
2. Open your profile → **Share** (or the three-dot menu) → copy the link it gives you.
3. Open `data/business.js` in the project and paste it in:
   ```js
   googleMapsUrl: "https://g.page/your-real-link-here",
   ```
4. Tell me once it's in, or paste it to me directly and I'll add it and redeploy.

---

## 3. Fill in everything Google uses to rank you

### 3.1 Name

Keep it as **WebDigiGrow**. Don't add keywords like "Website Development
Delhi" into the name field — Google's guidelines don't allow it, and it
risks the profile being suspended or re-verified, which would freeze
whatever reviews you have. The website now carries the full description
for you (see 3.3).

### 3.2 Categories

- **Primary:** confirmed as **Website designer**. That's a reasonable
  primary category, but adding the ones below gets you into more searches.
- **Additional:** add any of these that are true: **Software company**,
  **Internet marketing service**, **Marketing agency**, **Web hosting company**
  (only if relevant), **Computer consultant**.

Categories are one of the strongest ranking signals after the business name.

### 3.3 Description (max 750 characters)

📋
```
WebDigiGrow is a digital growth agency based in New Delhi, run by
co-founders Ankit Karan (Sales & Client Relations) and Ashwani Tiwari
(Technology & Operations).

We build websites, mobile apps, CRM and ERP systems, and custom software,
and run AI automation, SEO, digital marketing and branding for businesses
across Delhi NCR and remote clients across India.

Every project runs on a clear scope, a fixed quote, and full ownership of
your code, domain and accounts. Call or WhatsApp to discuss your project.
```

### 3.4 Services (Edit services → Add custom service)

Use these — they match the 7 service pages that actually exist on the
website, so the link in each service's description is real and works.

📋

| Service | Description | Link |
|---|---|---|
| Website Development | Fast, SEO-ready business websites built with Next.js and React, with an admin panel to update content yourself. | webdigigrow.com/website-development |
| App Development | Android and iOS apps built with React Native, with a secure backend and store-ready release. | webdigigrow.com/app-development |
| CRM & Automation Development | CRM and automation engines built around your sales process: lead capture, follow-ups, and reporting. | webdigigrow.com/crm-development |
| Custom Software Development | Internal tools, portals and business platforms built for performance, security and scale. | webdigigrow.com/custom-software-development |
| AI, ML & Intelligent Automation | AI chatbots, document processing, and workflow automation for growing businesses. | webdigigrow.com/ai-ml-automation |
| Branding & Design | Logo, brand identity, and UI/UX design that gives your business a premium presence. | webdigigrow.com/branding-design |
| Digital Marketing & SEO | Technical SEO, content, and performance marketing campaigns built for measurable leads. | webdigigrow.com/digital-marketing-seo |

### 3.5 Products (Edit products → Add product)

One product per service, each linking to its real page. Use a screenshot
of the relevant page, or a cover image from `public/assets/img/blog/`, as
the product photo. Set the button to **Learn more**.

📋

| Product name | Link |
|---|---|
| Website Development in Delhi | https://webdigigrow.com/website-development |
| App Development in Delhi | https://webdigigrow.com/app-development |
| CRM & ERP Development | https://webdigigrow.com/crm-development |
| Custom Software Development | https://webdigigrow.com/custom-software-development |
| AI & Automation | https://webdigigrow.com/ai-ml-automation |
| Branding & UI/UX Design | https://webdigigrow.com/branding-design |
| SEO & Digital Marketing | https://webdigigrow.com/digital-marketing-seo |

### 3.6 Hours, opening date, attributes

- **Hours:** your profile currently shows **"Open 24 hours,"** which isn't
  believable for a development studio and Google tends to distrust it —
  it can suppress ranking or get silently "corrected" by Google itself.
  Set real hours (for example Mon–Sat 10:00–19:00), then tell me what you
  set so I can match `data/business.js` to it.
- **Opening date:** set the month and year WebDigiGrow actually started.
- **Attributes:** add any that apply (online appointments, identifies as
  women-led/veteran-led/etc. if true, online estimates).

### 3.7 Photos (add 2–3 a week)

Real photos only: you and Ankit at work, screens showing real projects
(with client permission, or use the generated demo screens from the
`/company-overview` brochure page as placeholders), your workspace. Add a
clear **logo** (use `/assets/img/webdigigrow.png`) and a **cover photo**.

---

## 4. Reviews

**27 reviews, 5.0 average.** That's a strong foundation — don't risk it by
review-gating or incentivising reviews (see the rules below). Keep adding
real reviews from new clients at the same steady pace.

📋 **WhatsApp message to send each happy client** (get the link from your
profile's "Ask for reviews" button):
```
Hi [Name], it was great working with you on your [website / app / CRM].
If you have a minute, a short Google review would really help us:
[review link]

Mentioning what we built and your city helps other businesses find us.
Thank you!
```

Rules (breaking these risks Google removing reviews or penalising the profile):
- Never offer discounts, gifts or payment for reviews.
- Never ask only your happiest clients and skip anyone unhappy (no "review gating").
- Never write reviews for your own business or swap reviews with other businesses.

📋 **Reply template** (reply within 2 days, every time):
```
Thank you, [Name]! It was a pleasure building your [website / app / CRM]
in [city]. Wishing your business great success — Team WebDigiGrow
```

---

## 5. Posts: one a week

Each post needs a cover image, 100–200 words, and a **Learn more** button
to a real page. These rotate through your actual blog posts and service
pages — all of the links below already exist and work today.

📋

1. *"Thinking about local SEO? Here's how to rank your Google Business Profile, step by step."* → /blog/local-seo-google-business-profile-delhi
2. *"Is your website slow? Here's what Core Web Vitals actually measure, and why it costs you leads."* → /blog/core-web-vitals-website-speed
3. *"Hiring a development partner? Here are the questions to ask before you sign anything."* → /blog/how-to-choose-software-development-company
4. *"Redesigning your website? Use this checklist so you don't lose your Google rankings in the process."* → /blog/website-redesign-checklist
5. *"Most of your visitors are on a phone. Here's why mobile-first design is no longer optional."* → /blog/mobile-first-website-design
6. Show a real recent project: a screenshot and one line about the client's problem and what you built.
7. Share a client review screenshot (with their permission).

You have 30 blog posts live, so there's material for months of weekly posts
without repeating.

---

## 6. Show up in AI assistants (ChatGPT, Gemini, Copilot, Perplexity)

AI assistants recommend businesses they see described consistently across
several sources. `public/llms.txt` on the website is one of those sources;
these are the rest.

- [ ] **Bing Places for Business** ([bingplaces.com](https://www.bingplaces.com)): import your Google profile in one click. Bing data feeds Copilot and parts of ChatGPT's search.
- [ ] **Apple Business Connect** ([businessconnect.apple.com](https://businessconnect.apple.com)): claim your listing for Apple Maps and Siri.
- [ ] **LinkedIn company page** named "WebDigiGrow", same tagline, website and phone as everywhere else.
- [ ] **Clutch, GoodFirms, DesignRush**: developer/agency directories AI tools read often.
- [ ] **Justdial, Sulekha, IndiaMART**: check the name, phone and website match exactly.
- [ ] Answer 2–3 questions a week on **Quora / Reddit** (for example, "best website development agency in Delhi", "how much does a CRM cost in India") with genuinely useful answers that mention your work where relevant.

---

## 7. Use the same details everywhere (NAP consistency)

Copy exactly, every time, on every directory and profile:

📋
```
WebDigiGrow
Shiv Market, Ashok Vihar, New Delhi, Delhi 110052
+91 73037 63053
https://webdigigrow.com
```

Different spellings of the name, address or phone across directories
confuse Google and weaken the profile.

---

## 8. Track what's working

Use tracking links so Google Analytics (or your analytics tool) shows
visits that came from the profile specifically.

📋 **Website link on your Google Business Profile:**
```
https://webdigigrow.com/?utm_source=google&utm_medium=organic&utm_campaign=gbp
```

📋 **Appointment/booking link, if Google shows that field:**
```
https://webdigigrow.com/contact?utm_source=google&utm_medium=organic&utm_campaign=gbp_booking
```

- **GBP → Performance:** calls, website clicks, direction requests, and the
  searches people used. Check monthly.
- **Ask every caller:** "How did you find us: Google Maps, Google search,
  ChatGPT, or a friend?" A simple note here is the most reliable data
  you'll get.

---

## 9. Weekly checklist (15–20 minutes)

- [ ] 1 post on the profile
- [ ] 2–3 new photos
- [ ] Send review requests to every client finished this week
- [ ] Reply to every new review
- [ ] Check calls and clicks in Performance
- [ ] Note where this week's callers found you

Give it 6–8 weeks of consistency before judging results — local rankings
move slowly, but a complete, active profile with real reviews is the
single highest-leverage thing you can do outside the website itself.
