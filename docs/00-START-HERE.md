# Start here

You are the only developer. A coding AI on your other computer will write the code. This folder tells that AI exactly what to build, in order.

Do not build this shop inside the Avaya Terraform folders. Copy this `docs` folder into your own GitHub repo on the machine where you will code.

## What you do on the coding machine

1. Install these programs, then restart the terminal:
   - Git
   - Docker Desktop
   - Python 3.12
   - Node.js 26 LTS
2. Clone your empty GitHub repo.
3. Copy this whole folder into the repo so the files live at `docs/`.
4. Commit and push.

```bash
git add docs
git commit -m "Add the build instructions for version 1"
git push
```

5. Open that repo in the coding AI. Paste the whole file `docs/01-PASTE-THIS-TO-THE-CODING-AI.md`, then add one line: `Do task 01 only.` That prompt tells the AI to follow `docs/08-BEST-PRACTICES.md` on every task.
6. When the AI finishes, run the checks written at the bottom of that task file yourself. If a check fails, paste the error back to the AI and say `Fix task 01 only.`
7. Commit and push.
8. Repeat with task 02, then 03, and so on. Never give the AI two task files at once.

## What "started" looks like

After task 06, you open `http://localhost:3000` and see six products: tomato, onion, cut beans, cut carrot, dosa batter, idli batter. The website is reading them from your own API and PostgreSQL.

The phone app starts at task 12, after an order works on the website.

## Rules for you

- One task, one commit.
- If the AI adds a feature that is not in the task file, tell it to remove it.
- AWS, Razorpay live mode, WhatsApp, and the Play Store come later. Local Docker is the first environment.
- The product rules in `02-PRODUCT-RULES.md` are already agreed. The AI must not invent a new shop.
