const projects = [
    // WEB
    { id: 1, title: "Quantum E-Store", category: "Web", desc: "A luxury e-commerce experience built with React and Framer Motion for ultra-smooth transitions.", img: "https://images.unsplash.com/photo-1557821552-17105176677c?w=800" },
    { id: 2, title: "Dark Portfolio", category: "Web", desc: "A specialized portfolio for designers featuring Glassmorphism and CSS animations.", img: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800" },
    { id: 3, title: "Fintech Dashboard", category: "Web", desc: "Real-time financial tracking with high-contrast data visualization components.", img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800" },
    
    // MOBILE
    { id: 11, title: "Pulse Fit App", category: "Mobile", desc: "Cross-platform fitness app with native performance and real-time biometric syncing.", img: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800" },
    { id: 12, title: "Traveler Pro", category: "Mobile", desc: "AI-driven travel companion that generates custom itineraries based on user location.", img: "https://images.unsplash.com/photo-1527631746610-bca00a040d60?w=800" },

    // AI
    { id: 21, title: "Neural Vision AI", category: "AI", desc: "Real-time object detection model capable of identifying over 80 unique classes.", img: "https://images.unsplash.com/photo-1507146426996-ef05306b995a?w=800" },
    { id: 22, title: "Linguist Bot", category: "AI", desc: "Advanced NLP chatbot utilizing the latest transformer models for natural conversation.", img: "https://images.unsplash.com/photo-1531746790731-6c087fecd05a?w=800" },

    // PYTHON
    { id: 31, title: "Ghost Scraper", category: "Python", desc: "High-speed headless web scraper built for massive data extraction without detection.", img: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=800" },
    { id: 32, title: "Auto-Trader Bot", category: "Python", desc: "Automated crypto trading script utilizing Bollinger Bands and RSI strategies.", img: "https://images.unsplash.com/photo-1611974714658-058e11ee906f?w=800" }
];

let currentCategory = "All";
let searchQuery = "";

function renderProjects() {
    const grid = document.getElementById('projectGrid');
    grid.innerHTML = "";

    const filtered = projects.filter(p => {
        const matchesCat = currentCategory === "All" || p.category === currentCategory;
        const matchesSearch = p.title.toLowerCase().includes(searchQuery);
        return matchesCat && matchesSearch;
    });

    filtered.forEach(p => {
        grid.innerHTML += `
            <div class="project-card">
                <img src="${p.img}" alt="${p.title}">
                <div class="card-content">
                    <h3>${p.title}</h3>
                    <p style="color: #94a3b8; font-size: 0.85rem;">${p.category} Development</p>
                    <button class="view-btn" onclick="showDetails(${p.id})">View Details</button>
                </div>
            </div>
        `;
    });
}

// Modal Interaction
function showDetails(id) {
    const p = projects.find(item => item.id === id);
    document.getElementById('modalTitle').innerText = p.title;
    document.getElementById('modalDesc').innerText = p.desc;
    document.getElementById('modalCategory').innerText = p.category;
    document.getElementById('modalImg').src = p.img;
    document.getElementById('projectModal').classList.remove('hidden');
}

function hideModal() {
    document.getElementById('projectModal').classList.add('hidden');
}

// Event Listeners
document.getElementById('closeModal').onclick = hideModal;
document.getElementById('closeBtn').onclick = hideModal;

document.getElementById('filterButtons').addEventListener('click', (e) => {
    if(e.target.classList.contains('filter-btn')) {
        document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
        e.target.classList.add('active');
        currentCategory = e.target.dataset.category;
        renderProjects();
    }
});

document.getElementById('searchInput').addEventListener('input', (e) => {
    searchQuery = e.target.value.toLowerCase();
    renderProjects();
});

// Close modal on outside click
window.onclick = (e) => {
    if(e.target.id === 'projectModal') hideModal();
};

// Start the page
renderProjects();