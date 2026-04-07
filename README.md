# Hello DevOps CI/CD Demo

## Purpose of This Demo
This project is a small Node.js + Express application built to **demonstrate DevOps basics in a practical way**.

It helps the team understand how a code change moves through a simple CI/CD flow:
1. A developer changes code
2. Code is pushed to GitHub
3. GitHub Actions runs tests automatically
4. If tests pass, the pipeline is successful
5. The new app version can be seen in the live UI/API output

## Why This Is Useful
- It gives a clear, visual example of **Continuous Integration** (tests run on every push)
- It shows the value of **automation** and fast feedback
- It is simple enough for new team members to understand quickly
- It can be used in demos, onboarding, and team knowledge sharing

## What This App Includes
- Backend API with Express:
  - `GET /api/message` returns a versioned message
- Frontend UI:
  - Displays the latest message from the backend
  - Explains the DevOps pipeline steps
  - Includes a **Refresh Message** button to check updates
- CI workflow:
  - File: `.github/workflows/ci.yml`
  - Runs on every push
  - Installs dependencies, runs tests, and prints success message

## How Teammates Can Run It Locally
### 1. Install dependencies
```bash
npm install
```

### 2. Start the app
```bash
npm start
```

### 3. Open in browser
- UI: `http://localhost:3000/index.html`
- API: `http://localhost:3000/api/message`

## How To See the CI/CD Behavior Yourself
1. Change the message in `server.js` (for example: `Hello DevOps v1` -> `Hello DevOps v2`)
2. Run tests locally:
```bash
npm test
```
3. Commit and push to GitHub
4. Open the **Actions** tab in GitHub and watch the workflow run
5. After deployment/update, refresh the UI to see the latest message

## Test Script
This project uses a very simple test in `test.js`:
- It checks that the message contains the word `DevOps`
- Pass = exit code 0
- Fail = exit code 1

---
This demo is intentionally simple so the team can focus on understanding the **DevOps feedback loop** instead of application complexity.
