import { serverFetch, type AuthTokenGetter } from "./api";

// Wire types for the persisted chat-agent API. Dashboard calls use the current
// Clerk session; /v1/chat-agents exposes the same contract to generated API
// keys for external clients.

export type ChatAgentStatus = "active" | "inactive";
// The server answers every chat agent with GPT-5 nano and rejects any other
// model, so the dashboard never sends a model section; the type only describes
// what the API returns.
export type ChatModelProvider = "openai";

export type ChatAgentSection = {
  name: string;
  phone_number_id?: string | null;
  status?: ChatAgentStatus;
};

export type ChatModelSection = {
  provider?: ChatModelProvider;
  name?: string;
  temperature?: number;
};

export type ChatPromptSection = {
  system_prompt?: string;
};

export type ChatKnowledgeBaseSection = {
  knowledge_base_ids?: string[];
};

export type ChatToolsSection = {
  tool_ids?: string[];
};

// Whether the agent takes orders and how. orders_on is read-only: the toggle is
// on and the Take Order tool is attached, which is when orders are really taken.
export type ChatOrderSection = {
  order_enabled?: boolean;
  order_instructions?: string;
  // Optional WhatsApp number the agent messages, from its own number, about
  // every order it places or changes, in E.164. Absent from servers that
  // predate it. Saved on its own (never with the autosave): the server asks
  // WhatsApp whether the number has an account and refuses it if not.
  order_notify_phone?: string;
  orders_on?: boolean;
};

// What the agent does with voice messages (transcribed, answered in text) and
// photos (read by the model). Absent from servers that predate it, which refuse
// the section on save, so it is only sent back when the server returned it.
export type ChatMediaSection = {
  voice_messages_enabled: boolean;
  images_enabled: boolean;
};

// The owner's website, which the agent reads while it replies when on. Absent
// from servers that predate it, so, like media, it is only sent back when the
// server returned it. The address is stored as typed.
export type ChatWebsiteSection = {
  website_enabled: boolean;
  website_url: string;
};

// Human intervention: when a chat matches the description, the agent calls a
// person in, messaging the optional WhatsApp number from its own. The number is
// saved only once WhatsApp says it has an account. Absent from servers that predate it, so, like website, it is
// only sent back when the server returned it. Both stored as typed.
export type ChatHumanInterventionSection = {
  // Its own on/off switch. Absent from servers that predate it.
  human_intervention_enabled?: boolean;
  human_intervention_description: string;
  human_intervention_phone: string;
  // After a sent alert, turn the AI off for that customer so a person takes
  // over. Absent from servers that predate it.
  human_intervention_pause_ai?: boolean;
};

// Whether the agent sends the owner's uploaded images and files. Absent from
// servers that predate the switch, so it is only sent back when returned.
export type ChatFilesSection = {
  files_enabled: boolean;
};

// Agent Rules. short_replies on (the default): a line or two, like a person
// texting; off, the agent picks the length. agent_rules: the owner's own rules,
// sent to the model right after the prompt ('' = none). Each is absent from
// servers that predate it, so it is only sent back when returned.
// ai_off_on_request (off by default): a customer who asks in the chat for the
// AI to stop gets it turned off for that conversation only, and the owner can
// type "AI off" / "AI on" to a customer from the number's own phone.
export type ChatBehaviorSection = {
  short_replies: boolean;
  agent_rules?: string;
  ai_off_on_request?: boolean;
};

// What the running server reports about serving the agent. Never saved: it is
// read-only and absent from older servers.
export type ChatRuntimeSection = {
  provider_configured: boolean;
  last_error?: string;
  last_error_at?: string;
};

// One persisted chat agent, as ChatAgentResource in the OpenAPI document.
export type ApiChatAgent = {
  id: string;
  created_at: string;
  updated_at: string;
  agent: ChatAgentSection;
  model?: ChatModelSection;
  prompt?: ChatPromptSection;
  knowledge_base?: ChatKnowledgeBaseSection;
  tools?: ChatToolsSection;
  order?: ChatOrderSection;
  media?: ChatMediaSection;
  website?: ChatWebsiteSection;
  files?: ChatFilesSection;
  behavior?: ChatBehaviorSection;
  human_intervention?: ChatHumanInterventionSection;
  // True once the account has sent every reply it is allowed; the agent stays
  // silent until the limit is lifted. Read-only.
  reply_limit_reached?: boolean;
  // Only present while the agent has sent its replies for the hour: when it
  // starts answering again. Read-only.
  hourly_limit_resets_at?: string;
  // True once the account has used up its free trial and has no paid plan: the
  // agent is off and the server keeps it off. Read-only.
  free_trial_ended?: boolean;
  // The account's AI replies so far and how many it gets free, across all its
  // agents. Absent on a paid plan. Read-only.
  free_trial?: { used: number; limit: number };
  runtime?: ChatRuntimeSection;
};

export type CreateChatAgentPayload = {
  agent: ChatAgentSection;
  model?: ChatModelSection;
  prompt?: ChatPromptSection;
  knowledge_base?: ChatKnowledgeBaseSection;
  tools?: ChatToolsSection;
  order?: Pick<ChatOrderSection, "order_enabled" | "order_instructions" | "order_notify_phone">;
  media?: ChatMediaSection;
  website?: ChatWebsiteSection;
  files?: ChatFilesSection;
  behavior?: ChatBehaviorSection;
  human_intervention?: ChatHumanInterventionSection;
};

// Every section and every field inside a supplied section is optional on
// update. A supplied id array replaces the current attachment set rather than
// adding to it.
export type UpdateChatAgentPayload = {
  agent?: Partial<ChatAgentSection>;
  model?: Partial<ChatModelSection>;
  prompt?: Partial<ChatPromptSection>;
  knowledge_base?: Partial<ChatKnowledgeBaseSection>;
  tools?: Partial<ChatToolsSection>;
  order?: Pick<ChatOrderSection, "order_enabled" | "order_instructions" | "order_notify_phone">;
  media?: Partial<ChatMediaSection>;
  website?: Partial<ChatWebsiteSection>;
  files?: Partial<ChatFilesSection>;
  behavior?: Partial<ChatBehaviorSection>;
  human_intervention?: Partial<ChatHumanInterventionSection>;
};

// The defaults the OpenAPI document declares for a new chat agent, so the
// dashboard form starts on the same values the API would apply.
export const chatAgentDefaults = {
  status: "inactive" as ChatAgentStatus,
  model: { provider: "openai" as ChatModelProvider, name: "gpt-5-nano", temperature: 0.3 },
};

type Envelope<T> = { success: boolean; message: string; data: T };

export class ChatAgentError extends Error {
  readonly status: number;
  // A machine-readable reason the server gave, such as "chat_agent_limit".
  readonly code: string;

  constructor(message: string, status: number, code = "") {
    super(message);
    this.name = "ChatAgentError";
    this.status = status;
    this.code = code;
  }
}

export function isChatAgentLimitError(error: unknown): boolean {
  return error instanceof ChatAgentError && error.code === "chat_agent_limit";
}

async function request<T>(
  path: string,
  init: RequestInit | undefined,
  getToken: AuthTokenGetter
): Promise<T> {
  let response: Response;
  try {
    response = await serverFetch(path, init, getToken);
  } catch {
    throw new ChatAgentError("Could not connect. Check your internet and try again.", 0);
  }

  let envelope: Envelope<T> | null = null;
  try {
    envelope = (await response.json()) as Envelope<T>;
  } catch {
    // The status fallback below covers an unexpected non-JSON response.
  }
  if (!response.ok || !envelope?.success) {
    const code = (envelope?.data as { code?: unknown } | undefined)?.code;
    throw new ChatAgentError(
      envelope?.message || `Request failed (${response.status})`,
      response.status,
      typeof code === "string" ? code : ""
    );
  }
  return envelope.data;
}

export function listDashboardChatAgents(getToken: AuthTokenGetter): Promise<ApiChatAgent[]> {
  return request<ApiChatAgent[]>("/v1/dashboard/chat-agents?limit=100", undefined, getToken);
}

// What changes on its own while an agent runs, for every agent on the account.
// A page keeping this up to date reads only this, not each agent's whole prompt.
export type ChatAgentLiveState = Pick<ApiChatAgent, "id" | "hourly_limit_resets_at" | "free_trial_ended" | "free_trial"> & {
  // The stored status, so an agent the server stopped (free trial over) shows
  // as stopped without a reload.
  status?: ChatAgentStatus;
};

export function listChatAgentLiveStates(getToken: AuthTokenGetter): Promise<ChatAgentLiveState[]> {
  return request<ChatAgentLiveState[]>("/v1/dashboard/chat-agents/live", undefined, getToken);
}

export function createDashboardChatAgent(
  payload: CreateChatAgentPayload,
  getToken: AuthTokenGetter
): Promise<ApiChatAgent> {
  return request<ApiChatAgent>(
    "/v1/dashboard/chat-agents",
    { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) },
    getToken
  );
}

export function updateDashboardChatAgent(
  id: string,
  payload: UpdateChatAgentPayload,
  getToken: AuthTokenGetter
): Promise<ApiChatAgent> {
  return request<ApiChatAgent>(
    `/v1/dashboard/chat-agents/${encodeURIComponent(id)}`,
    { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) },
    getToken
  );
}

export function deleteDashboardChatAgent(
  id: string,
  getToken: AuthTokenGetter
): Promise<{ id: string; deleted: boolean }> {
  return request<{ id: string; deleted: boolean }>(
    `/v1/dashboard/chat-agents/${encodeURIComponent(id)}`,
    { method: "DELETE" },
    getToken
  );
}

// One image or document the agent can send a customer. The bytes stay on the
// server; description says when the agent should send it.
export type ApiAgentFile = {
  id: string;
  file_name: string;
  mime_type: string;
  size_bytes: number;
  description: string;
  // Shared by the images of one set (the Multiple tab), sent together under
  // one note; null or missing for a single file.
  group_id?: string | null;
  created_at: string;
};

// Mirrors what the server takes, so a form can refuse a file before uploading it.
export const AGENT_FILE_ACCEPT = ".jpg,.jpeg,.png,.webp,.pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.csv";
export const AGENT_FILE_MAX_BYTES = 10 * 1024 * 1024;
export const AGENT_FILE_DESCRIPTION_MAX = 300;
// Every image of a set counts as one.
export const AGENT_FILES_MAX = 100;
// A set: 2 to 50 images under one note, 60 MB in all (big photos are shrunk
// in the browser first, so 50 fit).
export const AGENT_SET_ACCEPT = ".jpg,.jpeg,.png,.webp";
export const AGENT_SET_MIN = 2;
export const AGENT_SET_MAX = 50;
export const AGENT_SET_MAX_BYTES = 60 * 1024 * 1024;

const agentFilesPath = (agentId: string) => `/v1/dashboard/chat-agents/${encodeURIComponent(agentId)}/files`;

export function listAgentFiles(agentId: string, getToken: AuthTokenGetter): Promise<ApiAgentFile[]> {
  return request<ApiAgentFile[]>(agentFilesPath(agentId), undefined, getToken);
}

// Content-Type is left unset: fetch derives it, boundary included, from the form.
export function uploadAgentFile(
  agentId: string,
  file: File,
  description: string,
  getToken: AuthTokenGetter
): Promise<ApiAgentFile> {
  const form = new FormData();
  form.append("description", description);
  form.append("file", file, file.name);
  return request<ApiAgentFile>(agentFilesPath(agentId), { method: "POST", body: form }, getToken);
}

export function updateAgentFile(
  agentId: string,
  fileId: string,
  description: string,
  getToken: AuthTokenGetter
): Promise<ApiAgentFile> {
  return request<ApiAgentFile>(
    `${agentFilesPath(agentId)}/${encodeURIComponent(fileId)}`,
    { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ description }) },
    getToken
  );
}

export function deleteAgentFile(agentId: string, fileId: string, getToken: AuthTokenGetter) {
  return request<{ id: string; deleted: boolean }>(
    `${agentFilesPath(agentId)}/${encodeURIComponent(fileId)}`,
    { method: "DELETE" },
    getToken
  );
}

// Several images under one note, which the agent sends together. All are
// added or none.
export function uploadAgentFileSet(
  agentId: string,
  images: File[],
  description: string,
  getToken: AuthTokenGetter
): Promise<ApiAgentFile[]> {
  const form = new FormData();
  form.append("description", description);
  for (const image of images) form.append("files", image, image.name);
  return request<ApiAgentFile[]>(`${agentFilesPath(agentId)}/sets`, { method: "POST", body: form }, getToken);
}

export function deleteAgentFileSet(agentId: string, groupId: string, getToken: AuthTokenGetter) {
  return request<{ group_id: string; deleted: number }>(
    `${agentFilesPath(agentId)}/sets/${encodeURIComponent(groupId)}`,
    { method: "DELETE" },
    getToken
  );
}

// The file itself, for its owner to look at (thumbnails and the viewer).
export async function fetchAgentFileBlob(agentId: string, fileId: string, getToken: AuthTokenGetter): Promise<Blob> {
  let response: Response;
  try {
    response = await serverFetch(
      `${agentFilesPath(agentId)}/${encodeURIComponent(fileId)}/content`,
      undefined,
      getToken
    );
  } catch {
    throw new ChatAgentError("Could not connect. Check your internet and try again.", 0);
  }
  if (!response.ok) throw new ChatAgentError(`Could not load the file (${response.status})`, response.status);
  return response.blob();
}
