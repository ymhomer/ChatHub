import { createPrivateSpace, listConversations, listMessages, requireAppUser } from "@/lib/server/chat";

export async function GET(request: Request) {
  try {
    const user = await requireAppUser();
    const conversations = await listConversations(user.id);
    const first = conversations[0];
    const history = first && new URL(request.url).searchParams.get("initial") === "1"
      ? await listMessages(user.id, first.id).then(messages => ({ conversationId: first.id, messages })).catch(() => undefined)
      : undefined;
    return Response.json({ conversations, history }, { headers: { "Cache-Control": "private, no-store" } });
  }
  catch { return Response.json({ error: "Please sign in." }, { status: 401 }); }
}

export async function POST() {
  try {
    const user = await requireAppUser();
    await createPrivateSpace(user.id);
    return Response.json({ conversations: await listConversations(user.id) }, { status: 201 });
  } catch { return Response.json({ error: "Unable to open Inbox." }, { status: 400 }); }
}
