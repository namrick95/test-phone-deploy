#!/usr/bin/env bash
# Publish the phone demo to GitHub Pages (static site at repo root).
# First run:  ./deploy-pages.sh <repo-name>          # creates github.com/<you>/<repo-name>
#             ./deploy-pages.sh <owner>/<repo-name>   # same, explicit owner
# Updates:    ./deploy-pages.sh <owner>/<repo-name> update
# Requires: git, GitHub CLI (gh), and `gh auth login`.
set -euo pipefail

REPO_SLUG="${1:?usage: ./deploy-pages.sh <repo-name> | <owner>/<repo-name> [update]}"
MODE="${2:-create}"
DIR="$(cd "$(dirname "$0")" && pwd)"
SITE_FILES=(index.html phone.html config.js library.js)

ensure_gh() {
  if command -v gh >/dev/null 2>&1; then
    return 0
  fi
  cat >&2 <<'EOF'

GitHub CLI (gh) is not installed.

Install it in your Terminal, then run this script again:

  macOS (Homebrew):   brew install gh
  All platforms:      https://cli.github.com/

Verify:  gh --version

EOF
  exit 1
}

ensure_gh_auth() {
  if gh auth status >/dev/null 2>&1; then
    return 0
  fi
  cat >&2 <<'EOF'

You are not signed in to GitHub.

In your Terminal, run:

  gh auth login

Choose: GitHub.com → HTTPS → Login with a web browser.

Optional (helps git push over HTTPS):

  gh auth setup-git

Verify:  gh auth status

Then run this script again.

EOF
  exit 1
}

ensure_gh
ensure_gh_auth
# Use gh as HTTPS git credential helper when available.
gh auth setup-git -h github.com >/dev/null 2>&1 || true

if [[ "$REPO_SLUG" != */* ]]; then
  REPO_SLUG="$(gh api user -q .login)/$REPO_SLUG"
fi
OWNER="${REPO_SLUG%%/*}"
NAME="${REPO_SLUG#*/}"

for f in "${SITE_FILES[@]}"; do
  [[ -f "$DIR/$f" ]] || { echo "Missing $DIR/$f" >&2; exit 1; }
done

ensure_gitignore() {
  local gi="$DIR/.gitignore"
  if [[ ! -f "$gi" ]]; then
    cat > "$gi" <<'GITIGNORE'
.deploy-state.json
GITIGNORE
    return
  fi
  grep -qxF '.deploy-state.json' "$gi" 2>/dev/null || echo '.deploy-state.json' >> "$gi"
}

stage_site() {
  ensure_gitignore
  git add .gitignore deploy.sh deploy-pages.sh "${SITE_FILES[@]}" 2>/dev/null || true
  for f in "${SITE_FILES[@]}"; do git add -f "$f"; done
  if git diff --cached --quiet; then
    echo "No changes to publish."
    return 1
  fi
  git commit -m "Publish phone demo site"
  return 0
}

pages_url() {
  if [[ "$OWNER" == *.github.io ]]; then
    echo "https://${OWNER}/"
  else
    echo "https://${OWNER}.github.io/${NAME}/"
  fi
}

enable_pages() {
  if gh api "repos/$REPO_SLUG/pages" >/dev/null 2>&1; then
    return 0
  fi
  gh api -X POST "repos/$REPO_SLUG/pages" \
    -f build_type=legacy \
    -f source[branch]=main \
    -f source[path]=/ >/dev/null 2>&1 || \
  gh api -X PUT "repos/$REPO_SLUG/pages" \
    -f build_type=legacy \
    -f source[branch]=main \
    -f source[path]=/ >/dev/null
}

push_existing() {
  [[ -n "$(git remote get-url origin 2>/dev/null || true)" ]] || {
    echo "No origin remote. Run without 'update' to create/link the repo." >&2
    exit 1
  }
  if stage_site; then
    git push origin main
  else
    git push origin main 2>/dev/null || true
  fi
  enable_pages
  echo "Updated: $(pages_url)"
  echo "Next: add $(pages_url) to your Messenger Deployment's allowed domains."
}

if [[ "$MODE" == "update" ]]; then
  cd "$DIR"
  [[ -d .git ]] || { echo "Not a git repo yet. Run without 'update' first." >&2; exit 1; }
  git checkout -B main >/dev/null 2>&1 || git checkout -B main
  push_existing
  exit 0
fi

cd "$DIR"
if [[ ! -d .git ]]; then
  git init -b main >/dev/null
fi

if gh api "repos/$REPO_SLUG" >/dev/null 2>&1; then
  echo "Repository exists: https://github.com/$REPO_SLUG"
  if ! git remote get-url origin >/dev/null 2>&1; then
    git remote add origin "https://github.com/$REPO_SLUG.git"
  fi
else
  echo "Creating public repository github.com/$REPO_SLUG"
  gh repo create "$NAME" --public --description "Genesys Cloud AVA phone demo" \
    --source "$DIR" --remote origin --push=false 2>/dev/null || \
  gh repo create "$REPO_SLUG" --public --description "Genesys Cloud AVA phone demo"
  if ! git remote get-url origin >/dev/null 2>&1; then
    git remote add origin "https://github.com/$REPO_SLUG.git"
  fi
fi

git checkout -B main >/dev/null 2>&1 || true
stage_site || true
git push -u origin main

enable_pages
URL="$(pages_url)"
echo
echo "Done. GitHub Pages may take 2–15 minutes on first publish."
echo "Site: $URL"
echo "Next: add $URL to your Messenger Deployment's allowed domains."