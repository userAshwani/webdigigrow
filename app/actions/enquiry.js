"use server";

import { appendFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { headers } from "next/headers";
import nodemailer from "nodemailer";
import { business } from "@/data/business";

// Every enquiry is written to a log file on the server first, then emailed.
// If email is not configured or fails, the enquiry is still kept in the log,
// so a lead is never silently dropped.
//
// Server settings (put them in .env.production next to package.json on the
// server; that file is git-ignored and survives deploys):
//   SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS   mail account that sends
//   ENQUIRY_TO        where enquiries go (default info@webdigigrow.com)
//   ENQUIRY_LOG_FILE  log path (default ~/webdigigrow-enquiries.jsonl)

const LIMIT = 5;
const WINDOW_MS = 10 * 60 * 1000;
const recent = new Map();

function tooMany(ip) {
  const now = Date.now();
  const hits = (recent.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  hits.push(now);
  recent.set(ip, hits);
  return hits.length > LIMIT;
}

function clean(value, max) {
  return String(value ?? "").replace(/\s+/g, " ").trim().slice(0, max);
}

function escapeHtml(text) {
  return text.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
}

async function saveToLog(entry) {
  const file = process.env.ENQUIRY_LOG_FILE || path.join(os.homedir(), "webdigigrow-enquiries.jsonl");
  await appendFile(file, JSON.stringify(entry) + "\n", "utf8");
}

async function sendEmail(entry) {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) return false;

  const port = Number(SMTP_PORT) || 465;
  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS }
  });

  const rows = [
    ["Name", entry.name],
    ["Phone", entry.phone],
    ["Email", entry.email || "-"],
    ["Service", entry.service || "-"],
    ["Budget", entry.budget || "-"],
    ["Message", entry.message || "-"],
    ["Form", entry.source],
    ["Page", entry.page || "-"],
    ["Time", entry.time]
  ];

  await transporter.sendMail({
    from: `"WebDigiGrow Website" <${SMTP_USER}>`,
    to: process.env.ENQUIRY_TO || business.email,
    replyTo: entry.email || undefined,
    subject: `New enquiry: ${entry.name} (${entry.service || "General"})`,
    text: rows.map(([k, v]) => `${k}: ${v}`).join("\n"),
    html: `<table cellpadding="6">${rows
      .map(([k, v]) => `<tr><td><b>${k}</b></td><td>${escapeHtml(String(v))}</td></tr>`)
      .join("")}</table>`
  });
  return true;
}

export async function submitEnquiry(formData) {
  // Bots fill the hidden "company_website" field; people never see it.
  if (clean(formData.get("company_website"), 200)) return { ok: true };

  const entry = {
    name: clean(formData.get("name"), 80),
    phone: clean(formData.get("phone"), 20),
    email: clean(formData.get("email"), 120),
    service: clean(formData.get("service"), 80),
    budget: clean(formData.get("budget"), 60),
    message: clean(formData.get("message"), 2000),
    source: clean(formData.get("source"), 40) || "website",
    page: clean(formData.get("page"), 200),
    time: new Date().toISOString()
  };

  if (entry.name.length < 2) return { ok: false, error: "Please enter your name." };
  const digits = entry.phone.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 13) {
    return { ok: false, error: "Please enter a valid 10-digit phone number." };
  }
  if (entry.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(entry.email)) {
    return { ok: false, error: "Please check your email address, or leave it empty." };
  }

  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
  if (tooMany(ip)) {
    return { ok: false, error: "Too many requests. Please call or WhatsApp us instead." };
  }

  let saved = false;
  let emailed = false;
  try {
    await saveToLog(entry);
    saved = true;
  } catch (err) {
    console.error("[enquiry] could not write log:", err.message);
  }
  try {
    emailed = await sendEmail(entry);
  } catch (err) {
    console.error("[enquiry] email failed:", err.message);
  }
  if (!emailed) console.warn("[enquiry] not emailed (SMTP not set or failed):", JSON.stringify(entry));

  if (!saved && !emailed) {
    return { ok: false, error: "We could not send your enquiry. Please WhatsApp or call us instead." };
  }
  return { ok: true, name: entry.name };
}
