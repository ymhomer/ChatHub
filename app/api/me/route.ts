import { authMethods, getAppUser } from "@/lib/server/auth";

export async function GET(request: Request) {
  try {
    const user = await getAppUser();
    if (!user) return Response.json({ signedIn: false });
    if (new URL(request.url).searchParams.get("basic") === "1") {
      return Response.json({ signedIn: true, user }, { headers: { "Cache-Control": "private, no-store" } });
    }
    const methods = await authMethods();
    return Response.json({ signedIn: true, user, auth: { email: methods.email, hasPassword: methods.hasPassword, chatgptLinked: methods.chatgptLinked, passkeyCount: methods.passkeys.length } });
  } catch (error) {
    if (error instanceof Error && error.message === "ACCOUNT_LINK_REQUIRED") return Response.json({ signedIn: false, linkRequired: true, error: "This email is registered. Sign in with email, then link ChatGPT in account settings." });
    return Response.json({ signedIn: false });
  }
}
