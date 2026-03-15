// Main application logic for displaying job listings

// User's criteria
const CRITERIA = {
    titles: ['VP of Growth', 'VP of Demand Generation', 'Vice President of Growth', 'VP Growth'],
    minSalary: 300000,
    locations: ['San Francisco', 'New York', 'SF', 'NYC', 'Bay Area']
};

function formatDate(dateString) {
    return dateString || 'Recently posted';
}

function getSourceBadge(source) {
    const badges = {
        linkedin: '<span class="source-badge source-linkedin">LinkedIn</span>',
        wellfound: '<span class="source-badge source-wellfound">Wellfound</span>',
        jungle: '<span class="source-badge source-jungle">Welcome to the Jungle</span>'
    };
    return badges[source] || '';
}

function extractSalaryNumber(salaryString) {
    if (!salaryString || salaryString === 'Not specified') return 0;

    // Extract numbers from salary string (e.g., "$220k - $300k" -> 300)
    const matches = salaryString.match(/\$?(\d+)k?\s*-\s*\$?(\d+)k?/i);
    if (matches) {
        const high = parseInt(matches[2]);
        return high * 1000; // Convert to actual number
    }

    // Single number (e.g., "$300k")
    const single = salaryString.match(/\$?(\d+)k?/i);
    if (single) {
        return parseInt(single[1]) * 1000;
    }

    return 0;
}

function matchesCriteria(job) {
    // Check title
    const titleMatch = CRITERIA.titles.some(title =>
        job.title.toLowerCase().includes(title.toLowerCase())
    );

    // Check salary
    const salary = extractSalaryNumber(job.salary);
    const salaryMatch = salary >= CRITERIA.minSalary;

    // Check location
    const locationMatch = CRITERIA.locations.some(loc =>
        job.location && job.location.toLowerCase().includes(loc.toLowerCase())
    );

    return titleMatch && salaryMatch && locationMatch;
}

function createJobCard(job, source, isPriority = false) {
    return `
        <div class="job-card ${isPriority ? 'priority' : ''}">
            <div class="job-header">
                <div style="flex: 1;">
                    <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 0.5rem;">
                        ${getSourceBadge(source)}
                        ${isPriority ? '<span class="match-badge">✓ Match</span>' : ''}
                    </div>
                    <h3 class="job-title">${job.title}</h3>
                    <div class="company-name">${job.company}</div>
                </div>
            </div>

            <div class="job-meta">
                ${job.location ? `<span class="meta-item">📍 ${job.location}</span>` : ''}
                ${job.salary ? `<span class="meta-item">💰 ${job.salary}</span>` : ''}
                ${job.equity ? `<span class="meta-item">📈 ${job.equity}</span>` : ''}
                ${job.stage ? `<span class="meta-item">🚀 ${job.stage}</span>` : ''}
                ${job.contract ? `<span class="meta-item">📄 ${job.contract}</span>` : ''}
            </div>

            ${job.description ? `<div class="job-description">${job.description}</div>` : ''}

            ${job.tags ? `
                <div class="tags">
                    ${job.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                </div>
            ` : ''}

            <div class="job-footer">
                <span class="posted-date">📅 ${formatDate(job.posted)}</span>
                <a href="${job.link}" target="_blank" class="apply-btn">View Job →</a>
            </div>
        </div>
    `;
}

function displayJobs() {
    // Combine all jobs with source info
    const allJobs = [
        ...jobsData.linkedin.map(job => ({ ...job, source: 'linkedin' })),
        ...jobsData.wellfound.map(job => ({ ...job, source: 'wellfound' })),
        ...jobsData.jungle.map(job => ({ ...job, source: 'jungle' }))
    ];

    // Split into priority and other jobs
    const priorityJobs = allJobs.filter(job => matchesCriteria(job));
    const otherJobs = allJobs.filter(job => !matchesCriteria(job));

    // Display priority jobs
    const priorityContainer = document.getElementById('priority-jobs');
    if (priorityJobs.length > 0) {
        priorityContainer.innerHTML = priorityJobs
            .map(job => createJobCard(job, job.source, true))
            .join('');
    } else {
        priorityContainer.innerHTML = '<div class="empty-state">No jobs match your exact criteria yet. Check "Other Jobs" below for related opportunities.</div>';
    }
    document.getElementById('priority-count').textContent = `${priorityJobs.length} jobs`;

    // Display other jobs
    const otherContainer = document.getElementById('other-jobs');
    if (otherJobs.length > 0) {
        otherContainer.innerHTML = otherJobs
            .map(job => createJobCard(job, job.source, false))
            .join('');
    } else {
        otherContainer.innerHTML = '<div class="empty-state">No other jobs available.</div>';
    }
    document.getElementById('other-count').textContent = `${otherJobs.length} jobs`;

    // Update total counts
    document.getElementById('total-jobs').textContent = allJobs.length;
    document.getElementById('matched-jobs').textContent = priorityJobs.length;
}

// Initialize the page
document.addEventListener('DOMContentLoaded', displayJobs);
