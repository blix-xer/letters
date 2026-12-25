# letters

A mobile-first interactive letter experience.

## Run locally
- Node.js 20+
- `npm install`
- `npm start`
- Open `http://localhost:3000`

## Deploy on a separate Render account
Create a **Web Service** from this repository in the separate Render account.
- Runtime: Node
- Build command: `npm install`
- Start command: `npm start`
- No environment variables are required.

Do not connect or deploy this project through the existing SPIDER-MD Render account.

## Visitor sessions and answers
Every new page load begins at the opening scene. Animation progress is kept in the visitor's browser only and is not shared between visitors.

When YES or NO is selected, the page displays an acknowledgement and sends only the choice and timestamp to the server. It does not intentionally collect a visitor name, email, or IP address. Responses are appended to `responses.ndjson` in the service filesystem.

**Important hosting limitation:** Render's ordinary service filesystem is ephemeral unless a persistent disk is configured. Responses may be lost during redeploys/restarts, and a persistent disk is not configured in this starter. For durable response history, connect a database or persistent disk before relying on it.

## Final screen
The supplied screenshot is used as the design reference. The final reveal is a CSS book-opening animation; the screenshot is not modified or embedded as a fake PDF.
