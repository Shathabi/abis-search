#!/bin/bash

# Setup script for daily job search automation
# This creates a launchd job to run daily at 9:00 AM

PLIST_FILE="$HOME/Library/LaunchAgents/com.abisearch.dailyjobs.plist"
SCRIPT_PATH="/Users/abiravindra/abis-search/daily-job-search.sh"

# Make the search script executable
chmod +x "$SCRIPT_PATH"

# Create the launchd plist file
cat > "$PLIST_FILE" << EOF
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
    <key>Label</key>
    <string>com.abisearch.dailyjobs</string>

    <key>ProgramArguments</key>
    <array>
        <string>$SCRIPT_PATH</string>
    </array>

    <key>StartCalendarInterval</key>
    <dict>
        <key>Hour</key>
        <integer>9</integer>
        <key>Minute</key>
        <integer>0</integer>
    </dict>

    <key>StandardOutPath</key>
    <string>/Users/abiravindra/abis-search/daily-output.log</string>

    <key>StandardErrorPath</key>
    <string>/Users/abiravindra/abis-search/daily-error.log</string>

    <key>RunAtLoad</key>
    <false/>
</dict>
</plist>
EOF

echo "✓ Created launchd plist at: $PLIST_FILE"

# Load the launchd job
launchctl unload "$PLIST_FILE" 2>/dev/null || true
launchctl load "$PLIST_FILE"

echo "✓ Loaded daily job search automation"
echo ""
echo "The job search will run daily at 9:00 AM"
echo ""
echo "To manually run now:"
echo "  $SCRIPT_PATH"
echo ""
echo "To check status:"
echo "  launchctl list | grep abisearch"
echo ""
echo "To disable:"
echo "  launchctl unload $PLIST_FILE"
echo ""
echo "Logs will be saved to:"
echo "  /Users/abiravindra/abis-search/search-log.txt"
echo "  /Users/abiravindra/abis-search/daily-output.log"
