---
title: Conversion Tracking: Measuring Calls, WhatsApp Chats and Forms
shortTitle: Tracking Calls, WhatsApp and Forms
category: Marketing
tag: Analytics
date: 08 Dec 2026
imageAlt: Conversion tracking for phone calls, WhatsApp clicks and enquiry forms
excerpt: If you cannot see which marketing brings calls, WhatsApp chats and enquiries, you cannot improve it. Here is how to track every type of conversion and connect it to your ads, SEO and website.
metaTitle: Conversion Tracking for Calls, WhatsApp & Forms | WebDigiGrow
metaDescription: How to track calls, WhatsApp clicks and form enquiries in Google Analytics and Google Ads: setup methods, call tracking and offline conversions.
service: /digital-marketing-seo
---

Ask many business owners which marketing brings them the most customers, and the honest answer is often "we are not sure". They run Google Ads, post on Instagram, invest in SEO and maintain a Google Business Profile, but they cannot see which efforts turn into calls, WhatsApp chats and enquiries.

Conversion tracking solves this. It records each meaningful action a potential customer takes and connects it to the source that brought them. With proper tracking, you can see what works, stop spending on what does not and improve your results steadily.

This guide explains what to track, how to set it up and how to use the data, with a focus on the contact methods Indian customers actually use: phone calls, WhatsApp and forms.

## What is a conversion?

A conversion is an action that matters to your business. For most service businesses, the key conversions are:

- **Phone calls** from the website, ads or Google Business Profile.
- **WhatsApp clicks** that open a chat with your business.
- **Form submissions,** such as enquiry, quote or booking forms.
- **Bookings and purchases** completed online.
- **Email clicks** on your address.

Secondary actions, such as brochure downloads or viewing the pricing or contact page, can also be tracked as signs of interest.

## Why tracking calls and WhatsApp matters in India

In India, many customers prefer to call or message rather than fill in forms. If you only track forms, you may conclude that your website or ads bring few enquiries, when in fact most customers are calling or using WhatsApp. Tracking all contact methods gives the true picture.

## Tracking on your website

### Form submissions

The most reliable method is to send visitors to a dedicated thank-you page after a successful submission, and track views of that page as a conversion. Alternatively, track a successful submission event directly. Avoid tracking button clicks alone, because clicks on the submit button do not mean the form was submitted successfully.

### Call button clicks

Phone numbers should be clickable links on mobile. Each tap can be tracked as an event in Google Analytics and as a conversion in Google Ads. This measures intent to call, though not whether the call connected.

### WhatsApp clicks

WhatsApp buttons open a chat link. Track clicks on these links as events. Using a pre-filled message, such as "Hi, I found you on your website and need help with...", also helps your team identify website enquiries when the chat arrives.

### Email clicks

Track clicks on your email address links as events.

### Setting up events

These events can be set up with Google Tag Manager or directly in your website code, then marked as key events in GA4. Our [GA4 guide for business owners](/blog/google-analytics-4-guide) explains key events.

## Tracking Google Ads conversions

Google Ads needs its own conversion data to optimise campaigns. Options include:

- **Website conversions:** form submissions, call clicks and WhatsApp clicks on your website, tracked with the Google tag or imported from GA4.
- **Calls from ads:** call assets and call ads with Google forwarding numbers can track call duration, so you can count only calls above a minimum length as conversions.
- **Calls from the website:** Google forwarding numbers can be shown dynamically on your website to track calls made after clicking an ad, where available.

Choose your primary conversions carefully. If Google Ads optimises for every WhatsApp click, including accidental taps, it may chase low-quality traffic. Prioritise actions that represent real leads.

## Tracking Meta ads conversions

For Facebook and Instagram ads, install the Meta Pixel and consider the Conversions API for more reliable data. Track the same key actions: form submissions, call clicks and WhatsApp clicks. Meta's click-to-WhatsApp ads report conversations started directly in Ads Manager.

## Tracking your Google Business Profile

Your Business Profile Performance report shows calls, website clicks, direction requests, bookings and messages from your profile. Add UTM tags to your profile's website link so visits from your profile are identified separately in Google Analytics, rather than merged with organic search.

## Call tracking for offline and complex sources

For businesses where calls are the main conversion, call tracking services provide unique phone numbers for different sources, such as Google Ads, the website, a newspaper ad or a hoarding. They record which number was called, call duration and sometimes recordings, with the caller's consent where required. Dynamic number insertion can show different numbers to website visitors depending on how they arrived.

Choose call tracking carefully. Changing numbers can confuse customers if not handled well, and your main business number should stay consistent on your Google Business Profile and directories.

## Connecting leads to sales: offline conversions

The most valuable insight comes from knowing which leads become paying customers. With a CRM that records the source of each lead, you can:

- See which channels bring customers, not just enquiries.
- Import offline conversions into Google Ads, telling Google which clicks led to sales, so it can optimise for quality.
- Calculate the real return on each marketing channel.

Our guide to [lead management systems](/blog/lead-management-system) explains how to capture and track lead sources.

## UTM tags

UTM tags are small additions to links that tell analytics tools where a visitor came from. Add them to links in:

- WhatsApp broadcasts and status updates.
- Email campaigns.
- Social media posts and bios.
- QR codes on print material.
- Your Google Business Profile website link.

Without them, many of these visits appear as direct traffic with no source.

## Consent and privacy

Tracking involves collecting data about visitors. Explain it in your privacy policy, follow applicable data protection rules and use consent settings where required. Inform callers if calls are recorded.

## Reporting that helps decisions

A useful monthly view shows, for each channel:

- Visitors or clicks.
- Calls, WhatsApp chats and form enquiries.
- Leads that became customers.
- Spend, for paid channels.

This allows simple decisions: increase investment where leads and customers come from, improve or stop what does not work.

## Common mistakes

- Tracking only forms and ignoring calls and WhatsApp.
- Counting button clicks as completed form submissions.
- Duplicate tracking that inflates conversions.
- Optimising ads for low-quality actions.
- Not tagging WhatsApp, email and QR code links.
- Never connecting leads to actual sales.
- Tracking set up once and never checked again after website changes.

## Test your tracking

After setup, test every conversion yourself: submit forms, tap call and WhatsApp buttons, and check that each appears correctly in GA4's real-time or debug view and in your ad platforms. Re-test after website changes.

## How WebDigiGrow helps

At WebDigiGrow we set up complete conversion tracking as part of our [digital marketing services](/digital-marketing-seo): form, call, WhatsApp and email tracking in GA4, Google Ads and Meta, UTM tagging, Business Profile tracking, CRM source tracking and offline conversion imports. We test everything and report results in plain language. See also our [landing page conversion tips](/blog/landing-page-conversion-tips).

## Frequently asked questions

### Can I track WhatsApp enquiries from my website?

Yes. Clicks on WhatsApp buttons can be tracked as events in Google Analytics and conversions in Google Ads and Meta. Pre-filled messages also help your team identify website enquiries.

### How do I know which calls came from Google Ads?

Use call assets with Google forwarding numbers for calls directly from ads, and website call tracking for calls made after clicking an ad. Call tracking services can also assign numbers to sources.

### What is an offline conversion?

It is a sale or qualified lead recorded outside your website, such as in your CRM, which can be sent back to Google Ads so campaigns optimise for real customers rather than just enquiries.

### Why does my analytics show so much direct traffic?

Visits from untagged links, such as WhatsApp messages, emails and QR codes, often appear as direct. Adding UTM tags to these links helps analytics identify the true source.
