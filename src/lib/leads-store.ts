import "server-only";
import { JWT } from "google-auth-library";
import { promises as fs } from "fs";
import path from "path";

/**
 * Lead storage backed by Google Sheets (no database).
 * Sheet tab "Leads", one row per submission. Column order below — do not reorder once live.
 * Local fallback (.data/leads.json) is used only in development or when LOCAL_LEADS_FILE=1.
 */
export const LEAD_COLUMNS = [
  "id", "createdAt", "type", "name", "phone", "email", "service", "preferredDate", "preferredTime", "message",
  "sourcePage", "landingPage", "utmSource", "utmMedium", "utmCampaign", "referrer", "status", "notes", "updatedAt",
] as const;

export type LeadStatus = "New" | "Contacted" | "Booked" | "Completed" | "Lost";
export const LEAD_STATUSES: LeadStatus[] = ["New", "Contacted", "Booked", "Completed", "Lost"];

export type Lead = Record<(typeof LEAD_COLUMNS)[number], string> & { status: LeadStatus };

const TAB = process.env.GOOGLE_SHEET_TAB || "Leads";
const lastCol = String.fromCharCode(64 + LEAD_COLUMNS.length); // "S"

export const sheetsConfigured = () =>
  Boolean(process.env.GOOGLE_SHEET_ID && process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL && process.env.GOOGLE_PRIVATE_KEY);

const useLocalFile = () => !sheetsConfigured() && (process.env.NODE_ENV !== "production" || process.env.LOCAL_LEADS_FILE === "1");

export const storageMode = () => (sheetsConfigured() ? "google-sheets" : useLocalFile() ? "local-file" : "not-configured");

/* ───────────── Google auth (shared with analytics) ───────────── */
let jwt: JWT | null = null;
export async function googleToken() {
  if (!jwt) {
    jwt = new JWT({
      email: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
      key: (process.env.GOOGLE_PRIVATE_KEY || "").replace(/\\n/g, "\n"),
      scopes: [
        "https://www.googleapis.com/auth/spreadsheets",
        "https://www.googleapis.com/auth/analytics.readonly",
        "https://www.googleapis.com/auth/webmasters.readonly",
      ],
    });
  }
  const { token } = await jwt.getAccessToken();
  if (!token) throw new Error("Could not obtain Google access token");
  return token;
}

async function sheets(pathAndQuery: string, init?: RequestInit) {
  const token = await googleToken();
  const res = await fetch(`https://sheets.googleapis.com/v4/spreadsheets/${process.env.GOOGLE_SHEET_ID}${pathAndQuery}`, {
    ...init,
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json", ...(init?.headers || {}) },
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Google Sheets error ${res.status}: ${await res.text()}`);
  return res.json();
}

let headerChecked = false;
async function ensureHeader() {
  if (headerChecked) return;
  const r = await sheets(`/values/${encodeURIComponent(`${TAB}!A1:${lastCol}1`)}`);
  if (!r.values?.[0]?.length) {
    await sheets(`/values/${encodeURIComponent(`${TAB}!A1:${lastCol}1`)}?valueInputOption=RAW`, {
      method: "PUT",
      body: JSON.stringify({ values: [LEAD_COLUMNS as unknown as string[]] }),
    });
  }
  headerChecked = true;
}

const toRow = (l: Lead) => LEAD_COLUMNS.map((c) => l[c] ?? "");
const fromRow = (row: string[]): Lead =>
  Object.fromEntries(LEAD_COLUMNS.map((c, i) => [c, row[i] ?? ""])) as Lead;

/* ───────────── Local JSON fallback ───────────── */
const localFile = path.join(process.cwd(), ".data", "leads.json");
async function readLocal(): Promise<Lead[]> {
  try {
    return JSON.parse(await fs.readFile(localFile, "utf8"));
  } catch {
    return [];
  }
}
async function writeLocal(leads: Lead[]) {
  await fs.mkdir(path.dirname(localFile), { recursive: true });
  await fs.writeFile(localFile, JSON.stringify(leads, null, 2));
}

/* ───────────── Public API ───────────── */
export async function addLead(lead: Lead) {
  if (sheetsConfigured()) {
    await ensureHeader();
    await sheets(`/values/${encodeURIComponent(`${TAB}!A:${lastCol}`)}:append?valueInputOption=RAW&insertDataOption=INSERT_ROWS`, {
      method: "POST",
      body: JSON.stringify({ values: [toRow(lead)] }),
    });
    return;
  }
  if (useLocalFile()) {
    const all = await readLocal();
    all.push(lead);
    await writeLocal(all);
    return;
  }
  throw new Error("Lead storage is not configured. Add the Google Sheets environment variables.");
}

export async function getLeads(): Promise<Lead[]> {
  let leads: Lead[] = [];
  if (sheetsConfigured()) {
    const r = await sheets(`/values/${encodeURIComponent(`${TAB}!A2:${lastCol}`)}`);
    leads = ((r.values as string[][]) || []).filter((row) => row[0]).map(fromRow);
  } else if (useLocalFile()) {
    leads = await readLocal();
  }
  return leads.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function updateLead(id: string, patch: { status?: LeadStatus; notes?: string }) {
  const updatedAt = new Date().toISOString();
  if (sheetsConfigured()) {
    const r = await sheets(`/values/${encodeURIComponent(`${TAB}!A:A`)}`);
    const idx = ((r.values as string[][]) || []).findIndex((row) => row[0] === id);
    if (idx < 1) throw new Error("Lead not found");
    const rowNum = idx + 1;
    const cur = await sheets(`/values/${encodeURIComponent(`${TAB}!Q${rowNum}:S${rowNum}`)}`);
    const [status, notes] = (cur.values?.[0] as string[]) || [];
    await sheets(`/values/${encodeURIComponent(`${TAB}!Q${rowNum}:S${rowNum}`)}?valueInputOption=RAW`, {
      method: "PUT",
      body: JSON.stringify({ values: [[patch.status ?? status ?? "New", patch.notes ?? notes ?? "", updatedAt]] }),
    });
    return;
  }
  if (useLocalFile()) {
    const all = await readLocal();
    const l = all.find((x) => x.id === id);
    if (!l) throw new Error("Lead not found");
    if (patch.status) l.status = patch.status;
    if (patch.notes !== undefined) l.notes = patch.notes;
    l.updatedAt = updatedAt;
    await writeLocal(all);
    return;
  }
  throw new Error("Lead storage is not configured");
}
