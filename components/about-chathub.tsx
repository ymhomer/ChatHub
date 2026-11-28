export function AboutChatHub() {
  return <section className="settings-about" aria-labelledby="about-chathub-title">
    <h2 id="about-chathub-title">About ChatHub</h2>
    <div className="settings-about-brand">
      <span className="brand-mark" aria-hidden="true">C</span>
      <div><strong>ChatHub</strong><p>A private workspace for messages, files, and temporary sharing.</p></div>
    </div>
    <h3>What’s new</h3>
    <article className="settings-release">
      <time dateTime="2026-11-28">28 Nov 2026</time>
      <h4>Settings and faster sign-in</h4>
      <ul>
        <li>Open account, sharing, and release information from one window.</li>
        <li>Email and Passkey sign-ins open the workspace without reloading the app.</li>
      </ul>
    </article>
    <article className="settings-release">
      <h4>Sharing and file management</h4>
      <ul>
        <li>Manage sharing links and temporary folders together.</li>
        <li>Preview larger thumbnails and select files across the scrolling list.</li>
      </ul>
    </article>
    <div className="settings-about-links">
      <a href="https://github.com/ymhomer/ChatHub" target="_blank" rel="noreferrer">ChatHub on GitHub ↗</a>
      <a href="https://github.com/ymhomer/ChatHub/blob/main/LICENSE" target="_blank" rel="noreferrer">MIT License ↗</a>
    </div>
  </section>;
}
