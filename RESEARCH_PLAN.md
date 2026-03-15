# VP of Growth Job Research Plan

## Objective
Research and compile all VP of Growth role job postings from the last 60 days across three major job platforms.

## Target Date Range
- Start Date: December 18, 2025 (60 days before February 16, 2026)
- End Date: February 16, 2026

## Research Agents

### Agent 1: LinkedIn Research
**Platform:** linkedin.com
**Target:** VP of Growth roles
**Timeframe:** Last 60 days
**Tasks:**
1. Search for "VP of Growth" job postings
2. Filter by date posted (last 60 days)
3. Extract key information:
   - Company name
   - Job title
   - Location (remote/hybrid/on-site)
   - Posting date
   - Job description highlights
   - Required qualifications
   - Salary range (if available)
   - Application link

### Agent 2: Wellfound Research
**Platform:** wellfound.com (formerly AngelList Talent)
**Target:** VP of Growth roles at startups
**Timeframe:** Last 60 days
**Tasks:**
1. Search for "VP of Growth" and related titles
2. Filter by recent postings (60 days)
3. Extract key information:
   - Company name and stage (Seed, Series A, B, etc.)
   - Job title
   - Equity range
   - Salary range
   - Location/remote options
   - Company size
   - Posting date
   - Application link

### Agent 3: Welcome to the Jungle Research
**Platform:** app.welcometothejungle.com
**Target:** VP of Growth roles
**Timeframe:** Last 60 days
**Tasks:**
1. Search for "VP of Growth" positions
2. Filter by publication date (last 60 days)
3. Extract key information:
   - Company name
   - Job title
   - Location
   - Contract type
   - Company culture highlights
   - Posting date
   - Application link

## Deliverables

### 1. Interactive Web Page
- `index.html` - Main job listings page with:
  - Responsive design with gradient header
  - Three platform sections (LinkedIn, Wellfound, Welcome to the Jungle)
  - Job cards with company, title, location, salary, and links
  - Real-time stats (total jobs, platforms, date range)
  - Direct links to apply for each position

### 2. Data Layer
- `jobs-data.js` - JavaScript file containing job data from all platforms
  - Structured data for each platform
  - Easy to update as agents complete research

### 3. Application Logic
- `app.js` - Renders jobs dynamically on the page
  - Formats job cards with all relevant information
  - Updates counters and statistics
  - Handles empty states during research

### 4. Analysis Features
- Total number of openings by platform
- Visual breakdown of job distribution
- Quick access to all job postings
- Easy filtering by platform

## Execution Timeline
1. **Phase 1:** Deploy 3 autonomous agents in parallel (15-30 min)
2. **Phase 2:** Collect and validate data from each agent
3. **Phase 3:** Consolidate findings into master report
4. **Phase 4:** Generate insights and recommendations

## Success Criteria
- ✓ All three platforms successfully researched
- ✓ Minimum 10 job postings collected (if available)
- ✓ Data structured and consistent across sources
- ✓ Consolidated report with actionable insights
- ✓ All data collected within 60-day window

## Notes
- Some platforms may require authentication
- Job availability varies by platform
- Focus on quality over quantity
- Capture unique insights from each platform
