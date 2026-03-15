#!/bin/bash

# Daily Job Search Automation
# Searches for VP of Growth jobs matching criteria
# Runs: Daily at 9:00 AM

set -e

PROJECT_DIR="/Users/abiravindra/abis-search"
LOG_FILE="$PROJECT_DIR/search-log.txt"
DATE=$(date '+%Y-%m-%d %H:%M:%S')

echo "[$DATE] Starting daily job search..." >> "$LOG_FILE"

cd "$PROJECT_DIR"

# Search LinkedIn for VP of Growth jobs
echo "[$DATE] Searching LinkedIn..." >> "$LOG_FILE"
claude-code << 'EOF'
Research VP of Growth and VP of Demand Generation job postings on LinkedIn.com from the last 7 days.

Criteria:
- Job titles: VP of Growth, VP of Demand Generation
- Salary: $300K+
- Location: San Francisco or New York
- Posted: Last 7 days

Extract and append new jobs to /Users/abiravindra/abis-search/jobs-data.js

Format as JavaScript objects with:
- title, company, location, salary, posted, description, tags, link

Only add NEW jobs not already in the file.
EOF

# Search Wellfound
echo "[$DATE] Searching Wellfound..." >> "$LOG_FILE"
claude-code << 'EOF'
Research VP of Growth jobs on Wellfound.com from the last 7 days.

Criteria:
- Job titles: VP of Growth, VP of Demand Generation
- Salary: $300K+
- Location: San Francisco or New York
- Posted: Last 7 days

Extract and append new jobs to /Users/abiravindra/abis-search/jobs-data.js
Only add NEW jobs not already in the file.
EOF

# Search Welcome to the Jungle
echo "[$DATE] Searching Welcome to the Jungle..." >> "$LOG_FILE"
claude-code << 'EOF'
Research VP of Growth jobs on welcometothejungle.com from the last 7 days.

Criteria:
- Job titles: VP of Growth, VP of Demand Generation
- Salary: $300K+
- Location: San Francisco or New York
- Posted: Last 7 days

Extract and append new jobs to /Users/abiravindra/abis-search/jobs-data.js
Only add NEW jobs not already in the file.
EOF

# Search target companies
echo "[$DATE] Checking target companies..." >> "$LOG_FILE"
claude-code << 'EOF'
Check Google, Meta, ServiceNow, DoorDash, and LinkedIn career pages for:
- VP of Growth
- VP of Demand Generation

Update /Users/abiravindra/abis-search/target-companies.js if any new roles found.
EOF

echo "[$DATE] Daily job search completed" >> "$LOG_FILE"
echo "---" >> "$LOG_FILE"
