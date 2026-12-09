SAT COMMAND CENTER — CLAUDE CONNECTION

FILES
- index.html: website structure
- style.css: website design
- script.js: dashboard and browser-side features
- server.js: private backend that calls the Claude API
- package.json: Node.js dependencies
- .env.example: example environment settings

IMPORTANT
The “Sign in to Claude” link opens Claude's official sign-in page in a new tab.
It does NOT authenticate this dashboard or give this website access to your
Claude account. The Claude Tutor uses the separate Claude API through server.js.

RUN LOCALLY
1. Install Node.js (ask a parent/guardian or your school IT helper if needed).
2. Open this folder in VS Code.
3. Open the VS Code terminal in this folder.
4. Run: npm install
5. Copy .env.example to a new file named .env.
6. Have a parent/guardian or project administrator configure the API key in .env.
   API usage may incur charges. Do not share the key or put it in script.js.
7. Run: npm start
8. Open: http://localhost:3000

Do not open index.html directly with file:// or use Live Server for the API feature.
The backend must be running. Keep .env private and never upload it to GitHub.
