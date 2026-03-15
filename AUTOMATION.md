# Daily Job Search Automation

This project includes automated daily job searches to find new VP of Growth and VP of Demand Generation positions.

## How It Works

**Automated Search Schedule:**
- Runs daily at 9:00 AM
- Searches LinkedIn, Wellfound, and Welcome to the Jungle
- Checks target companies (Google, Meta, ServiceNow, DoorDash, LinkedIn)
- Only adds NEW jobs (no duplicates)
- Logs all activity

## Setup

Run the setup script once to enable automation:

```bash
cd /Users/abiravindra/abis-search
./setup-daily-search.sh
```

This will:
- Make the search script executable
- Create a macOS launchd job
- Schedule daily execution at 9:00 AM
- Set up logging

## Manual Execution

To run the search manually at any time:

```bash
cd /Users/abiravindra/abis-search
./daily-job-search.sh
```

## Check Status

See if the automation is running:

```bash
launchctl list | grep abisearch
```

View recent logs:

```bash
tail -20 /Users/abiravindra/abis-search/search-log.txt
```

## Disable Automation

To stop the daily automation:

```bash
launchctl unload ~/Library/LaunchAgents/com.abisearch.dailyjobs.plist
```

To re-enable:

```bash
launchctl load ~/Library/LaunchAgents/com.abisearch.dailyjobs.plist
```

## Logs

**Search Activity Log:**
- `/Users/abiravindra/abis-search/search-log.txt` - Timestamps and search status

**System Logs:**
- `/Users/abiravindra/abis-search/daily-output.log` - Standard output
- `/Users/abiravindra/abis-search/daily-error.log` - Errors (if any)

## What Gets Searched Daily

### Job Boards (Last 7 Days)
1. **LinkedIn** - VP of Growth, VP of Demand Generation
2. **Wellfound** - Startup VP Growth roles with equity
3. **Welcome to the Jungle** - International VP Growth roles

### Target Companies (All Current Postings)
1. **Google** - careers.google.com
2. **Meta** - metacareers.com
3. **ServiceNow** - careers.servicenow.com
4. **DoorDash** - careersatdoordash.com
5. **LinkedIn** - careers.linkedin.com

### Search Criteria Applied
- **Titles:** VP of Growth, VP of Demand Generation
- **Salary:** $300K+ (when disclosed)
- **Location:** San Francisco or New York
- **Freshness:** Last 7 days for job boards, all current for target companies

## File Updates

The automation updates these files:
- `jobs-data.js` - Adds new job listings
- `target-companies.js` - Updates target company status
- `search-log.txt` - Logs all search activity

After new jobs are added, refresh your browser to see them on the web pages.

## Notifications

Currently, the system runs silently in the background. To get notified of new jobs:

**Option 1: Check the web page daily**
```bash
open /Users/abiravindra/abis-search/index.html
```

**Option 2: Check the log for "NEW JOBS FOUND"**
```bash
grep "NEW" /Users/abiravindra/abis-search/search-log.txt
```

**Option 3: Add email notifications** (requires additional setup)
- Modify `daily-job-search.sh` to send email when new jobs found
- Use `mail` command or SMTP service

## Troubleshooting

**Job not running:**
```bash
# Check if loaded
launchctl list | grep abisearch

# Check logs for errors
cat /Users/abiravindra/abis-search/daily-error.log
```

**Permissions issues:**
```bash
chmod +x /Users/abiravindra/abis-search/daily-job-search.sh
```

**Manually trigger:**
```bash
/Users/abiravindra/abis-search/daily-job-search.sh
```

## Customization

Edit `daily-job-search.sh` to:
- Change search criteria
- Add more job boards
- Modify search frequency (edit the plist file)
- Add custom notifications
- Filter by additional criteria

---

**Last Updated:** March 15, 2026
