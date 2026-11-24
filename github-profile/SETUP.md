# GitHub account setup (step by step)

Everything you need is already prepared in this folder:

- `avatar.jpg` — your portfolio photo, ready to upload as GitHub profile picture
- `README.md` — ready-made GitHub profile content

## 1. Create the account

1. Open https://github.com/signup
2. Use your email: `sajjadhossain022002@gmail.com`
3. Suggested username: `Sajjad-Hossain-2026` (if taken, try `sajjadhossain2026`)
4. Verify the email code GitHub sends you.

> Never share your password with anyone or paste it into chat.

## 2. Set the profile photo

1. Click your avatar → **Settings** → **Profile**
2. Upload `avatar.jpg` from this folder.
3. Save.

## 3. Put the profile README live

1. Click **+** → **New repository**
2. Repository name: exactly your username, e.g. `Sajjad-Hossain-2026`
3. Make it **Public** and tick **Add a README file**.
4. Open that repo → click `README.md` → pencil icon.
5. Delete everything and paste the full content of `github-profile/README.md`.
6. Commit changes. Your GitHub profile now shows the card with your photo, bio, skills, experience and projects.

## 4. Publish the portfolio (optional but recommended)

1. Create another public repo, e.g. `sajjad-portfolio`.
2. Upload these four files from the `Sajjad Hossain Portfolio` folder:
   - `index.html`
   - `style.css`
   - `script.js`
   - `photo.jpg`
3. In repo **Settings → Pages → Deploy from a branch → main / root**, then Save.
4. Add the live Pages link and repo link to the Projects section of your profile README.

## 5. If you want me to push the files for you

Install GitHub CLI, then sign in yourself:

```powershell
winget install --id GitHub.cli
gh auth login
```

After you are logged in, tell me and I can create the repos and push the prepared files. I will not ask for or store your password.
