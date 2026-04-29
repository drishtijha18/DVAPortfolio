// ===== REPO DATA =====
const repos = {
    loan: {
        name: 'Loan-Default-Risk-Analysis',
        image: 'assets/loan-preview.png',
        visibility: 'Public',
        readme: `
            <h1>📊 Loan Default Risk Analysis</h1>
            <p>This project analyzes loan applicant data to identify customers likely to default on loans using financial and demographic factors. It includes data cleaning, KPI analysis, dashboards, and risk segmentation to improve loan approval decisions and reduce default risk.</p>

            <h2>🎯 Project Overview</h2>
            <p>Loan default is a critical issue in the banking and financial industry. This analysis aims to help financial institutions make informed lending decisions by identifying patterns and risk factors associated with loan defaults.</p>

            <h2>🔑 Key Features</h2>
            <ul>
                <li><strong>Data Cleaning:</strong> Handled missing values, outliers, and inconsistent data entries</li>
                <li><strong>KPI Analysis:</strong> Calculated default rates, average loan amounts, income-to-loan ratios</li>
                <li><strong>Interactive Dashboard:</strong> Built a comprehensive Excel dashboard with multiple chart types</li>
                <li><strong>Risk Segmentation:</strong> Categorized applicants into risk tiers (Low, Medium, High)</li>
                <li><strong>Demographic Insights:</strong> Analyzed default rates across age groups, income levels, and employment types</li>
            </ul>

            <h2>🛠️ Tools & Technologies</h2>
            <div class="tech-badges">
                <span class="tech-badge"><span class="dot" style="background:#217346"></span> Microsoft Excel</span>
                <span class="tech-badge"><span class="dot" style="background:#4285f4"></span> Pivot Tables</span>
                <span class="tech-badge"><span class="dot" style="background:#e3b341"></span> Data Validation</span>
                <span class="tech-badge"><span class="dot" style="background:#f78166"></span> Conditional Formatting</span>
            </div>

            <h2>📈 Key Insights</h2>
            <ul>
                <li>Default rate found to be approximately <strong>12%</strong> across all loan categories</li>
                <li>Applicants with income below ₹3,00,000 had <strong>2.5x higher</strong> default probability</li>
                <li>Mortgage and personal loans showed the highest default amounts</li>
                <li>Younger borrowers (18-25) had significantly higher default rates</li>
            </ul>

            <h2>📂 Project Structure</h2>
            <ul>
                <li><code>Dashboard</code> — Main interactive dashboard with KPIs and charts</li>
                <li><code>Data</code> — Raw and cleaned loan applicant datasets</li>
                <li><code>Settings</code> — Configuration and formatting rules</li>
            </ul>

            <h2>🚀 How to Use</h2>
            <ol>
                <li>Download the Excel file from this repository</li>
                <li>Enable macros if prompted</li>
                <li>Navigate to the <strong>Dashboard</strong> tab for interactive analysis</li>
                <li>Use filters and slicers to explore data by different dimensions</li>
            </ol>
        `
    },
    car: {
        name: 'Used-Car-Price-Analysis',
        image: 'assets/car-preview.png',
        visibility: 'Public',
        readme: `
            <h1>🚗 Used Car Price Analysis</h1>
            <p>This project analyzes used car sales data to find factors affecting vehicle prices. It helps dealers make better pricing decisions using Python and Tableau.</p>

            <h2>🎯 Project Overview</h2>
            <p>The used car market is vast and pricing can be complex. This project uses data-driven analysis to uncover the key factors that influence used car prices, helping both dealers and buyers make informed decisions.</p>

            <h2>🔑 Key Features</h2>
            <ul>
                <li><strong>Price Trend Analysis:</strong> Visualized how car prices vary by year, brand, and mileage</li>
                <li><strong>Brand Comparison:</strong> Compared average prices across top 15 brands</li>
                <li><strong>Interactive Filters:</strong> Year, brand, model, body type, mileage range, and fuel type filters</li>
                <li><strong>Scatter Plot Analysis:</strong> Price vs mileage correlation with R² analysis</li>
                <li><strong>Market Intelligence Dashboard:</strong> KPI cards showing total listings, average price, median mileage</li>
            </ul>

            <h2>🛠️ Tools & Technologies</h2>
            <div class="tech-badges">
                <span class="tech-badge"><span class="dot" style="background:#E97627"></span> Tableau</span>
                <span class="tech-badge"><span class="dot" style="background:#3776AB"></span> Python</span>
                <span class="tech-badge"><span class="dot" style="background:#150458"></span> Pandas</span>
                <span class="tech-badge"><span class="dot" style="background:#e3b341"></span> Data Cleaning</span>
            </div>

            <h2>📈 Key Insights</h2>
            <ul>
                <li>BMW, Lexus, and Ford have the highest average prices among top brands</li>
                <li>Strong negative correlation (<strong>R² = 0.65</strong>) between mileage and price</li>
                <li>SUVs command a <strong>15-20% premium</strong> over sedans of the same year</li>
                <li>Average used car price: <strong>$24,715</strong> across 15,000+ listings</li>
            </ul>

            <h2>📂 Project Structure</h2>
            <ul>
                <li><code>Dashboard/</code> — Tableau workbook with interactive visualizations</li>
                <li><code>Data/</code> — Raw and processed car sales datasets</li>
                <li><code>Scripts/</code> — Python scripts for data cleaning and preprocessing</li>
            </ul>

            <h2>🚀 How to Use</h2>
            <ol>
                <li>Open the Tableau workbook file (<code>.twbx</code>)</li>
                <li>Use the filters panel on the right to explore by brand, model, year, etc.</li>
                <li>Hover over data points for detailed tooltips</li>
                <li>Switch between dashboard tabs for different analysis views</li>
            </ol>
        `
    }
};

// ===== VIEW SWITCHING =====
function showRepoDetail(repoKey) {
    const repo = repos[repoKey];
    if (!repo) return;

    document.getElementById('detailRepoName').textContent = repo.name;
    document.getElementById('detailVisibility').textContent = repo.visibility;
    document.getElementById('detailImage').src = repo.image;
    document.getElementById('detailImage').alt = repo.name;
    document.getElementById('readmeBody').innerHTML = repo.readme;

    document.getElementById('mainView').style.display = 'none';
    document.getElementById('detailView').style.display = 'flex';
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function showMain() {
    document.getElementById('mainView').style.display = 'flex';
    document.getElementById('detailView').style.display = 'none';
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ===== SEARCH & FILTER =====
function filterRepos() {
    const query = document.getElementById('repoSearch').value.toLowerCase();
    const cards = document.querySelectorAll('.repo-card');
    cards.forEach(card => {
        const name = card.querySelector('.repo-name').textContent.toLowerCase();
        const desc = card.querySelector('.repo-description').textContent.toLowerCase();
        card.style.display = (name.includes(query) || desc.includes(query)) ? '' : 'none';
    });
}

function filterByType(type, btn) {
    // Update active button
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const cards = document.querySelectorAll('.repo-card');
    cards.forEach(card => {
        if (type === 'all') {
            card.style.display = '';
        } else {
            card.style.display = card.dataset.type === type ? '' : 'none';
        }
    });
}

// ===== CONTRIBUTION GRAPH =====
function generateContribGraph() {
    const graph = document.getElementById('contribGraph');
    if (!graph) return;
    const levels = [
        '#161b22',        // 0 - empty
        '#0e4429',        // 1 - light
        '#006d32',        // 2 - medium
        '#26a641',        // 3 - bright
        '#39d353'         // 4 - max
    ];

    for (let week = 0; week < 52; week++) {
        for (let day = 0; day < 7; day++) {
            const cell = document.createElement('div');
            cell.className = 'contrib-cell';
            // Weighted random to make it look natural
            const rand = Math.random();
            let level;
            if (rand < 0.45) level = 0;
            else if (rand < 0.65) level = 1;
            else if (rand < 0.80) level = 2;
            else if (rand < 0.92) level = 3;
            else level = 4;
            cell.style.backgroundColor = levels[level];
            graph.appendChild(cell);
        }
    }
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
    generateContribGraph();
});
