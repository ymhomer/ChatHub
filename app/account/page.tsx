import AccountSecurity from "@/components/account-security";
import { appPath } from "@/lib/site-urls";

export default function AccountPage() {
  return <main className="account-page">
    <a className="account-back" href={appPath("/")}>← Back to ChatHub</a>
    <div className="account-card"><AccountSecurity /></div>
  </main>;
}
