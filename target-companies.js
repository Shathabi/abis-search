// Target companies research - Updated February 16, 2026

const targetCompanies = {
    google: {
        name: "Google",
        status: "No VP Growth/Demand Gen roles currently posted",
        closestRole: {
            title: "Head of Growth and Strategic Initiatives, YouTube",
            location: "Bengaluru, India / Ho Chi Minh City, Vietnam",
            link: "https://careers.google.com/jobs/results/78301147617469126-head-of-growth-and-strategic-initiatives/",
            note: "Not US-based"
        },
        typicalVPComp: "$285K-$516K base + significant equity (total comp $754K-$2.45M+)",
        careerPage: "https://careers.google.com",
        lastChecked: "2026-02-16"
    },

    meta: {
        name: "Meta",
        status: "No VP Growth/Demand Gen roles currently posted",
        closestRole: {
            title: "VP, Communications, APAC",
            location: "APAC Region",
            link: "https://www.metacareers.com/jobs/697885066604029",
            note: "Communications focus, not Growth/Demand Gen"
        },
        currentLeadership: "Alex Schultz oversees global marketing and growth",
        typicalVPComp: "$203K-$498K base + equity (total comp up to $4.4M+)",
        careerPage: "https://www.metacareers.com",
        lastChecked: "2026-02-16"
    },

    servicenow: {
        name: "ServiceNow",
        status: "No VP Growth/Demand Gen roles currently posted",
        availableRoles: [
            "Senior Product Marketing Manager (Santa Clara, San Diego)",
            "Sr. Industry Solutions Marketing Manager",
            "APAC Senior Marketing Campaign Manager"
        ],
        typicalVPComp: "Median $185K, senior roles up to $828K",
        careerPage: "https://careers.servicenow.com",
        lastChecked: "2026-02-16"
    },

    doordash: {
        name: "DoorDash",
        status: "No VP Growth/Demand Gen roles currently posted",
        currentLeadership: "Andy Wells - Head of Growth Marketing (80+ person team)",
        availableRoles: [
            "Director, Partner & Commercial Marketing (Boston, MA)",
            "Senior Associate, Growth Marketing - Ads (Los Angeles, CA)"
        ],
        locations: ["San Francisco", "Los Angeles", "New York", "Austin", "Miami", "Remote US"],
        careerPage: "https://careersatdoordash.com",
        lastChecked: "2026-02-16"
    },

    linkedin: {
        name: "LinkedIn",
        status: "No VP Growth/Demand Gen roles currently posted at LinkedIn itself",
        note: "LinkedIn platform shows 3,000+ VP of Growth roles at other companies",
        careerPage: "https://careers.linkedin.com",
        lastChecked: "2026-02-16"
    }
};

// Industry benchmarks for VP Growth roles at large tech companies
const industryBenchmarks = {
    vpGrowth: {
        averageSalary: "$157,532",
        salaryRange: "$115,000 - $277,500",
        sanFranciscoBayArea: "$257,227 average",
        equityRange: "0.25% - 1.0% at late-stage",
        totalCompLargeTech: "$500K - $2.5M+ (including equity)"
    },
    vpDemandGeneration: {
        averageSalary: "$130,282 - $157,532",
        salaryRange: "$100,000 - $184,000+",
        sanFranciscoBayArea: "$257,227 average",
        totalComp: "Includes significant RSU/stock grants"
    },
    notes: [
        "VP roles at large tech companies often 60-75% of comp from equity/RSUs",
        "These positions typically filled through executive recruiters",
        "Internal promotions common at this level",
        "Public postings are rare and brief"
    ]
};

// Recommendations for finding VP roles at these companies
const recommendations = [
    "Set up job alerts on each company's career page",
    "Network with current employees via LinkedIn",
    "Engage executive recruiters (Spencer Stuart, Heidrick & Struggles, Korn Ferry)",
    "Monitor company career pages weekly",
    "Consider adjacent roles: Head of Growth, VP of Marketing, VP of Product Marketing"
];
