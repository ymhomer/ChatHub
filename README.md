<div align="center">
  <h1>ChatHub</h1>
  <p><strong>Save notes, links, and files in one private workspace.</strong></p>
  <p>Capture on your phone, pick up on your computer, and share files when you need to.</p>
  <p><a href="https://ymhomer.github.io/ChatHub/"><strong>Open ChatHub →</strong></a></p>
  <p><a href="#quick-start">Quick start</a> · <a href="DEPLOYMENT.md">Self-hosting</a> · <a href="LICENSE">MIT License</a></p>
</div>

## Start with Inbox

Paste a note, drop in a screenshot, or save a link for later. Add captions and tags to make things easier to find, or move items from Inbox into dedicated spaces.

```mermaid
flowchart LR
    Capture["Paste text or add files"] --> Inbox["Inbox"]
    Inbox --> Organize["Organize and search"]
    Inbox --> Share["Create an expiring share link"]
    Transfer["Temporary Transfers"] --> Share
```

| Feature | What you can do |
| --- | --- |
| **Inbox and search** | Save notes, links, pictures, videos, and attachments. Search by filename, caption, or tag, and convert plain text to a TXT file. |
| **Preview and file selection** | Click a thumbnail for a larger preview. Use **Select files** to check items individually or drag to select across the list on desktop. Share up to 20 files at once. |
| **Sharing** | Create expiring upload or download links. Copy or revoke them in **Settings → Sharing**. |
| **Temporary Transfers** | Upload large files to a temporary folder and publish an expiring download link. The limit is 1 GiB per file and 2 GiB per folder. |
| **Chats** | Add friends, exchange private messages and attachments, and save received files to your Inbox. |

## Quick start

1. Open [ChatHub](https://ymhomer.github.io/ChatHub/) and sign in or register with email. After registering, save your recovery codes before opening the workspace.
2. In **Files → Inbox**, type a note, paste a link, or attach a file. Regular attachments are limited to 10 MB per file. Use **Temporary Transfers** for larger files.
3. Type `/` in the composer to see available commands. Try `/move picture` to move images to **Pictures**, or `/search` to search across your spaces.
4. Open the gear menu in the top-right corner to manage sign-in methods, passkeys, and share links, or read release notes under **About ChatHub**.

Anyone with an active share link can upload or download according to the link type. You can check the expiry or revoke the link in **Settings → Sharing**.

## Self-hosting

GitHub Pages serves the frontend, and Cloudflare Workers serves the API. D1 stores account and message data, and R2 stores files. To run your own instance, provision a D1 database and an R2 bucket, then follow the [deployment guide](DEPLOYMENT.md) for GitHub Actions settings and secrets.

## License and feedback

ChatHub is released under the [MIT License](LICENSE). Bundled third-party code retains its [original license notice](vendor/shadcn-tailwind-4.13.0.LICENSE.md).

[Report an issue](https://github.com/ymhomer/ChatHub/issues) · [Open ChatHub](https://ymhomer.github.io/ChatHub/)
