import { serverFetch, type AuthTokenGetter } from "./api";

// The Overview page's numbers: what the account's chat agents did in the last
// 7 days (today and the 6 days before, in the viewer's time zone), the 7 days
// before that for comparison, and how far setup has got.

export type OverviewDay = { date: string; replies: number; incoming: number };

export type OverviewConversation = {
  id: string;
  peer_name: string | null;
  peer_phone: string | null;
  ai_reply_enabled: boolean;
  last_message_role: "user" | "assistant" | null;
  last_message_at: string;
  preview: string | null;
};

export type Overview = {
  time_zone: string;
  days: OverviewDay[];
  replies: number;
  replies_prev: number;
  incoming: number;
  active_conversations: number;
  active_conversations_prev: number;
  new_contacts: number;
  new_contacts_prev: number;
  orders: number;
  orders_prev: number;
  new_orders: number;
  ai_off_conversations: number;
  recent: OverviewConversation[];
  setup: {
    phone_numbers: number;
    phone_numbers_connected: number;
    chat_agents: number;
    chat_agents_active: number;
    knowledge_bases: number;
    knowledge_bases_attached: boolean;
    tools: number;
    order_taking: boolean;
    human_intervention: boolean;
    website_reading: boolean;
    follow_ups: boolean;
    ai_groups: number;
  };
};

type Envelope = { success: boolean; message: string; data: Overview };

export function browserTimeZone(): string {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
  } catch {
    return "UTC";
  }
}

export async function getOverview(getToken: AuthTokenGetter): Promise<Overview> {
  let response: Response;
  try {
    response = await serverFetch(
      `/v1/dashboard/overview?tz=${encodeURIComponent(browserTimeZone())}`,
      undefined,
      getToken
    );
  } catch {
    throw new Error("Could not connect. Check your internet and try again.");
  }
  let envelope: Envelope | null = null;
  try {
    envelope = (await response.json()) as Envelope;
  } catch {
    // Covered by the status fallback below.
  }
  if (!response.ok || !envelope?.success) {
    throw new Error(envelope?.message || `Could not load the overview (${response.status}).`);
  }
  return envelope.data;
}
