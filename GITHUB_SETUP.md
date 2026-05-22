# GitHub Authentication Setup

You need to authenticate with GitHub to push your code. Here are the options:

## Option 1: Personal Access Token (Recommended)

### Step 1: Create a Personal Access Token
1. Go to GitHub.com and sign in
2. Click your profile picture → Settings
3. Scroll down and click "Developer settings"
4. Click "Personal access tokens" → "Tokens (classic)"
5. Click "Generate new token" → "Generate new token (classic)"
6. Give it a name like "Billing App Token"
7. Select expiration (recommend 90 days or No expiration)
8. Select scopes: Check "repo" (this gives full repository access)
9. Click "Generate token"
10. **IMPORTANT**: Copy the token immediately (you won't see it again!)

### Step 2: Use the Token
When Git asks for your password, use the token instead of your GitHub password.

```bash
git push -u origin main
# Username: Rajashreepal
# Password: [paste your token here]
```

## Option 2: GitHub CLI (If you want to install it)

### Install GitHub CLI
1. Download from: https://cli.github.com/
2. Install and restart your terminal
3. Run: `gh auth login`
4. Follow the prompts to authenticate

Then you can push with:
```bash
gh auth login
git push -u origin main
```

## Option 3: SSH Key (More secure, but more setup)

### Generate SSH Key
```bash
ssh-keygen -t ed25519 -C "your_email@example.com"
```

### Add to GitHub
1. Copy the public key: `cat ~/.ssh/id_ed25519.pub`
2. Go to GitHub Settings → SSH and GPG keys
3. Click "New SSH key" and paste the key

### Change remote to SSH
```bash
git remote set-url origin git@github.com:Rajashreepal/Billing.git
git push -u origin main
```

## Quick Start (Recommended)

1. **Create Personal Access Token** (follow Option 1 above)
2. **Run this command**:
   ```bash
   git push -u origin main
   ```
3. **When prompted**:
   - Username: `Rajashreepal`
   - Password: `[your personal access token]`

## After Successful Push

Your repository will contain:
- ✅ Complete billing review app
- ✅ README.md with documentation
- ✅ LICENSE file
- ✅ Deployment configuration
- ✅ All source code and assets

## Next Steps After Push

1. **Verify Upload**: Go to https://github.com/Rajashreepal/Billing
2. **Deploy**: Use Netlify, Vercel, or GitHub Pages (see deploy.md)
3. **Share**: Your app will be live and shareable!

## Troubleshooting

If you get authentication errors:
- Make sure you're using the token as password, not your GitHub password
- Check that the token has "repo" permissions
- Verify your username is correct: `Rajashreepal`

Need help? The token method is the easiest - just follow Option 1 above!