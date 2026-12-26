#!/bin/sh
# Installs the launchd job that runs sync-resume.mjs when the resume PDF changes (macOS).
#   scripts/install-resume-sync.sh [resume.pdf]     install or update
#   scripts/install-resume-sync.sh --remove         stop and remove the job
set -eu

LABEL=com.aslam.portfolio-resume-sync
PLIST="$HOME/Library/LaunchAgents/$LABEL.plist"
CLONE="$HOME/.local/share/portfolio-resume-sync"
LOG="$HOME/Library/Logs/portfolio-resume-sync.log"

launchctl bootout "gui/$(id -u)/$LABEL" 2>/dev/null || true
if [ "${1:-}" = "--remove" ]; then
  rm -f "$PLIST"
  echo "Removed. The clone is still at $CLONE"
  exit 0
fi

PDF="${1:-$HOME/tempy/resumes/Aslam__ai.pdf}"
# HTTPS with gh credentials: launchd has no ssh agent.
[ -d "$CLONE/.git" ] || git clone --quiet https://github.com/AslamSDM/portfolio.git "$CLONE"
git -C "$CLONE" config credential.https://github.com.helper ""
git -C "$CLONE" config --add credential.https://github.com.helper "!$(command -v gh) auth git-credential"
git -C "$CLONE" fetch --quiet origin
git -C "$CLONE" checkout --quiet --force -B resume-sync origin/main

BIN="$(dirname "$(command -v node)"):$(dirname "$(command -v claude)"):$(dirname "$(command -v gh)"):$(dirname "$(command -v pdftotext)"):/usr/bin:/bin:/usr/sbin:/sbin"
cat > "$PLIST" <<PLIST
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>Label</key><string>$LABEL</string>
  <key>ProgramArguments</key>
  <array>
    <string>$(command -v node)</string>
    <string>$CLONE/scripts/sync-resume.mjs</string>
    <string>--pdf</string><string>$PDF</string>
  </array>
  <key>EnvironmentVariables</key><dict><key>PATH</key><string>$BIN</string></dict>
  <key>WatchPaths</key><array><string>$PDF</string></array>
  <key>RunAtLoad</key><true/>
  <key>StandardOutPath</key><string>$LOG</string>
  <key>StandardErrorPath</key><string>$LOG</string>
</dict>
</plist>
PLIST
launchctl bootstrap "gui/$(id -u)" "$PLIST"
echo "Watching $PDF"
echo "Log: $LOG"
