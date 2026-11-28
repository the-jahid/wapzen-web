import type { AuthTokenGetter } from "@/lib/api";
import { markChatConversationDone, type ApiChatConversation } from "@/lib/chatConversations";
import { updateCachedEntries } from "@/lib/pageCache";

// "Human needed" → done, from wherever it was clicked: the red flag clears at
// once in every cached list (Conversations, an agent's Conversation tab) and on
// the open thread, then the server is told. If it refuses, the flag comes back.
export async function markConversationDone(id: string, getToken: AuthTokenGetter) {
  const setFlag = (flag: boolean) => {
    updateCachedEntries<ApiChatConversation[]>("chat-conversations:", (list) =>
      Array.isArray(list)
        ? list.map((conversation) => (conversation.id === id ? { ...conversation, needs_attention: flag } : conversation))
        : list
    );
    // Only an entry that exists (an id is one whole key; ids don't prefix others).
    updateCachedEntries<ApiChatConversation | null>(`chat-conversation:${id}`, (current) =>
      current ? { ...current, needs_attention: flag } : current
    );
  };
  setFlag(false);
  try {
    await markChatConversationDone(id, getToken);
  } catch (error) {
    setFlag(true);
    throw error;
  }
}
