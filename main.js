// Main JavaScript file for EcoInnovate platform

// DOMContentLoaded event listener
document.addEventListener('DOMContentLoaded', function() {
    // Initialize navigation active state
    initializeNavigation();
    
    // Initialize any dashboard tabs if present
    initializeDashboardTabs();
    
    // Initialize form submissions
    initializeForms();
    
    // Initialize voting functionality
    initializeVoting();
    
    // Initialize search functionality
    initializeSearch();
});

// Initialize navigation active state
function initializeNavigation() {
    const currentPage = getCurrentPage();
    const navLinks = document.querySelectorAll('.nav-links a');
    
    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        }
    });
}

// Get current page name
function getCurrentPage() {
    const path = window.location.pathname;
    const page = path.split('/').pop();
    return page || 'index.html';
}

// Initialize dashboard tabs
function initializeDashboardTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons and content sections
            document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
            document.querySelectorAll('.content-section').forEach(section => section.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Show corresponding content section
            const tabId = this.textContent.toLowerCase().replace(/\s+/g, '-');
            const contentSection = document.getElementById(tabId);
            if (contentSection) {
                contentSection.classList.add('active');
            }
        });
    });
}
fetch('/api/ideas')
    .then(response => response.json())
    .then(data => {
        console.log(data); // Replace with code to display ideas on your page
    })
    .catch(error => console.error('Error:', error));
    
// Initialize form submissions
function initializeForms() {
    const ideaForm = document.getElementById('idea-form');
    if (ideaForm) {
        ideaForm.addEventListener('submit', function(e) {
            e.preventDefault();
            submitIdea();
        });
    }
}

// Submit idea function
function submitIdea() {
    // In a real application, this would send data to a server
    alert('Thank you for submitting your idea! Our community will review it shortly.');
    
    // Reset form
    document.getElementById('idea-form').reset();
}

// Initialize voting functionality
function initializeVoting() {
    const voteButtons = document.querySelectorAll('.vote-btn');
    
    voteButtons.forEach(button => {
        button.addEventListener('click', function() {
            const ideaCard = this.closest('.idea-card, .idea-detail-header');
            if (ideaCard) {
                // In a real application, this would send data to a server
                alert('Thank you for voting! Your support helps bring this idea to life.');
                
                // Update vote count visually (in a real app, this would come from the server)
                const voteCountElement = ideaCard.querySelector('.votes, .idea-stats span:first-child');
                if (voteCountElement) {
                    const currentVotes = parseInt(voteCountElement.textContent.match(/\d+/)[0]);
                    voteCountElement.textContent = `votes: ${currentVotes + 1}`;
                }
            }
        });
    });
}

// Initialize search functionality
function initializeSearch() {
    const searchInput = document.getElementById('search-input');
    const searchBtn = document.getElementById('search-btn');
    const ideasGrid = document.querySelector('.ideas-grid');

    console.log(searchInput, searchBtn, ideasGrid); // Debug

    if (searchInput && searchBtn && ideasGrid) {
        searchBtn.addEventListener('click', function() {
            const query = searchInput.value.trim().toLowerCase();
            let found = false;

            const ideaCards = ideasGrid.querySelectorAll('.idea-card');
            ideaCards.forEach(card => {
                const title = card.querySelector('h4').textContent.toLowerCase();
                if (title.includes(query) && query !== "") {
                    card.style.display = '';
                    found = true;
                } else {
                    card.style.display = 'none';
                }
            });

            // Show message if no idea matches
            let message = document.getElementById('search-message');
            if (!message) {
                message = document.createElement('div');
                message.id = 'search-message';
                message.style.color = 'red';
                message.style.marginTop = '10px';
                ideasGrid.parentNode.appendChild(message);
            }
            if (!found && query !== "") {
                message.textContent = "This idea doesn't exist.";
            } else {
                message.textContent = "";
            }
        });

        // Optional: live search
        searchInput.addEventListener('input', function() {
            searchBtn.click();
        });
    }
}

// Pre-order function
function preOrder(productId) {
    // In a real application, this would add the product to the user's pre-order cart
    alert('Product added to your pre-order list! You will be notified when it becomes available.');
}

// Collaboration request function
function sendCollaborationRequest(projectId) {
    // In a real application, this would send a collaboration request to the project owner
    alert('Collaboration request sent! The project owner will review your request.');
}

// Initialize profile actions
function initializeProfileActions() {
    const editProfileButton = document.querySelector('.profile-actions .btn');
    if (editProfileButton) {
        editProfileButton.addEventListener('click', function() {
            // In a real application, this would open an edit profile modal or page
            alert('Edit profile functionality would open here.');
        });
    }
}

// Initialize all profile-related functionality
document.addEventListener('DOMContentLoaded', function() {
    initializeProfileActions();
});

// Utility function to format numbers (e.g., 1500 -> 1.5K)
function formatNumber(num) {
    if (num >= 1000000) {
        return (num / 1000000).toFixed(1) + 'M';
    }
    if (num >= 1000) {
        return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
}

// Update user stats dynamically
function updateUserStats() {
    const statElements = document.querySelectorAll('.stat-value');
    statElements.forEach(element => {
        const currentValue = parseInt(element.textContent);
        if (!isNaN(currentValue)) {
            element.textContent = formatNumber(currentValue);
        }
    });
}

// Call update stats on load
document.addEventListener('DOMContentLoaded', function() {
    updateUserStats();
});

// Toggle mobile menu (for future mobile support)
function toggleMobileMenu() {
    const navLinks = document.querySelector('.nav-links');
    if (navLinks) {
        navLinks.classList.toggle('active');
    }
}

// Add any other utility functions as needed
console.log('EcoInnovate platform JavaScript loaded successfully!');
