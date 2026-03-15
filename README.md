# Abi's Search - VP of Growth Job Tracker

A web-based job search tracker for VP of Growth positions across LinkedIn, Wellfound, and Welcome to the Jungle.

## 🎯 Quick Start

**View Job Listings:**
```bash
cd ~/abis-search
open index.html
```

**Track Target Companies (Google, Meta, ServiceNow, DoorDash, LinkedIn):**
```bash
open target-companies.html
```

Or use a local server:
```bash
python3 -m http.server 8000
# Then visit: http://localhost:8000
```

## ✨ Features

- **3 Platform Coverage**: LinkedIn, Wellfound, Welcome to the Jungle
- **Interactive UI**: Beautiful gradient design with job cards
- **Direct Links**: Click to apply directly on each platform
- **Real-time Stats**: Track total jobs and distribution
- **Responsive Design**: Works on desktop and mobile
- **Compensation Guide**: Detailed salary and equity benchmarks

## 📊 Current Status

**Total Jobs Found: 18**
- LinkedIn: 12 jobs
- Wellfound: 0 jobs (pending manual search)
- Welcome to the Jungle: 6 jobs

## 📁 File Structure

```
abis-search/
├── index.html              # Main job listings page
├── target-companies.html   # Target companies tracker (Google, Meta, etc.)
├── jobs-data.js           # Job data from all platforms
├── target-companies.js    # Target companies research data
├── app.js                 # Display logic
├── RESEARCH_PLAN.md       # Detailed research strategy
├── COMPENSATION_GUIDE.md  # Salary & equity benchmarks 2026
└── README.md              # This file
```

## 💰 Compensation Reference

See `COMPENSATION_GUIDE.md` for comprehensive 2026 compensation data including:
- Salary ranges by company stage (Seed to Series C+)
- Equity percentages and vesting schedules
- Market-specific compensation (SF, NYC, Remote, etc.)
- Negotiation strategies
- Links to major compensation databases (Carta, Pave, Levels.fyi)

**Quick Reference:**
- Series A VP Growth: ~$200k base + 0.75-1.0% equity
- Series B VP Growth: ~$260k base + 0.4-0.6% equity
- Series C+ VP Growth: ~$300k base + 0.2-0.3% equity

## 🔄 Updating Job Data

Edit `jobs-data.js` and add jobs to the respective arrays:

```javascript
const jobsData = {
    linkedin: [
        {
            title: "VP of Growth",
            company: "Example Corp",
            location: "San Francisco, CA (Remote)",
            salary: "$200k - $300k",
            posted: "2 days ago",
            description: "Brief description...",
            tags: ["SaaS", "B2B"],
            link: "https://linkedin.com/jobs/..."
        }
    ],
    // ... wellfound and jungle arrays
};
```

The page will automatically update when you refresh!

## 🔍 How Research Was Conducted

3 autonomous agents researched job postings:
1. **LinkedIn Agent** - Found 12 VP of Growth roles with full details
2. **Wellfound Agent** - Research pending (can be run manually)
3. **Welcome to the Jungle Agent** - Found 6 international roles

All jobs posted within last 60 days (since December 18, 2025).

## 📈 Key Findings

### LinkedIn (12 jobs)
- Salary range: $190k - $300k (where disclosed)
- Strong representation: Remote roles, B2B SaaS, Enterprise
- Top locations: Remote, New York, Los Angeles, San Francisco
- 3,000+ total VP of Growth jobs available on platform

### Welcome to the Jungle (6 jobs)
- Geographic focus: Europe (Paris, London), North America
- Strong culture emphasis on all listings
- Mix of B2B SaaS, fintech, healthtech
- Remote and hybrid options prevalent

### Market Insights
- High demand across SaaS, fintech, healthcare, e-commerce
- Remote work widely offered (60%+ of roles)
- AI/ML capabilities increasingly required
- Product-led growth (PLG) expertise highly valued

## 🎯 Next Steps

1. **Manual Wellfound search** - Complete research on wellfound.com
2. **Weekly updates** - Refresh job data weekly for new postings
3. **Application tracking** - Consider adding status tracker for applications
4. **Filtering** - Add filters by location, salary, remote/on-site

## 📚 Resources

- [RESEARCH_PLAN.md](RESEARCH_PLAN.md) - Full research methodology
- [COMPENSATION_GUIDE.md](COMPENSATION_GUIDE.md) - Salary & equity data
- [LinkedIn VP Growth Jobs](https://www.linkedin.com/jobs/vp-growth-jobs)
- [Wellfound Startup Jobs](https://wellfound.com/jobs)
- [Welcome to the Jungle](https://app.welcometothejungle.com)

---

**Last Updated:** February 16, 2026
**Project:** Abi's Search - VP of Growth Job Research
