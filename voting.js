// Voting functionality for EcoInnovate platform

// DOMContentLoaded event listener
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all voting functionality
    initializeVotingSystem();
});

// Initialize the voting system
function initializeVotingSystem() {
    // Add event listeners to all vote buttons
    const voteButtons = document.querySelectorAll('.vote-btn');
    
    voteButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            handleVote(this);
        });
    });
    
    console.log('Voting system initialized with', voteButtons.length, 'vote buttons');
}

// Handle vote action
function handleVote(voteButton) {
    // Get the parent container to find related elements
    const container = voteButton.closest('.idea-card, .idea-detail-header, .project-card');
    
    if (!container) {
        console.error('Vote button not within a recognized container');
        return;
    }
    
    // Get idea/product ID (in a real app, this would come from data attributes)
    const itemId = getItemId(container);
    
    // Check if user has already voted (in a real app, this would check server-side)
    if (hasUserVoted(itemId)) {
        showMessage('You have already voted for this item!', 'info');
        return;
    }
    
    // Perform the vote
    performVote(itemId, voteButton, container);
}

// Get item ID from container
function getItemId(container) {
    // In a real implementation, this would get the ID from data attributes
    // For now, we'll generate a pseudo ID based on the item title
    const titleElement = container.querySelector('h4');
    if (titleElement) {
        return titleElement.textContent.toLowerCase().replace(/\s+/g, '-');
    }
    return 'unknown-item';
}

// Check if user has already voted (simplified for demo)
function hasUserVoted(itemId) {
    // In a real app, this would check server-side or localStorage/sessionStorage
    // For demo purposes, we'll use sessionStorage
    const votedItems = JSON.parse(sessionStorage.getItem('votedItems') || '[]');
    return votedItems.includes(itemId);
}

// Record that user has voted (simplified for demo)
function recordUserVote(itemId) {
    // In a real app, this would be handled server-side
    const votedItems = JSON.parse(sessionStorage.getItem('votedItems') || '[]');
    if (!votedItems.includes(itemId)) {
        votedItems.push(itemId);
        sessionStorage.setItem('votedItems', JSON.stringify(votedItems));
    }
}

// Perform the actual vote
function performVote(itemId, voteButton, container) {
    // Show loading state
    const originalText = voteButton.textContent;
    voteButton.textContent = 'Voting...';
    voteButton.disabled = true;
    
    // Simulate API call delay
    setTimeout(() => {
        // In a real app, this would be an actual API call
        const success = simulateVoteAPI(itemId);
        
        if (success) {
            // Update UI
            updateVoteCount(container);
            recordUserVote(itemId);
            
            // Update button state
            voteButton.textContent = 'Voted!';
            voteButton.classList.add('voted');
            
            // Show success message
            showMessage('Thank you for your vote!', 'success');
        } else {
            // Reset button on failure
            voteButton.textContent = originalText;
            voteButton.disabled = false;
            
            // Show error message
            showMessage('There was an error processing your vote. Please try again.', 'error');
        }
    }, 500);
}

// Simulate API call for voting
function simulateVoteAPI(itemId) {
    // This simulates a 90% success rate
    return Math.random() > 0.1;
}

// Update vote count in UI
function updateVoteCount(container) {
    const voteCountElement = container.querySelector('.votes, .idea-stats span:first-child, .stat-value:first-child');
    
    if (voteCountElement) {
        // Extract current count
        const currentText = voteCountElement.textContent;
        const match = currentText.match(/[\d,]+/);
        
        if (match) {
            // Parse current count (handling commas)
            const currentCount = parseInt(match[0].replace(/,/g, ''));
            
            // Update with new count
            const newCount = currentCount + 1;
            
            // Format the new count with commas for thousands
            const formattedCount = newCount.toLocaleString();
            
            // Replace the count in the text
            const newText = currentText.replace(/[\d,]+/, formattedCount);
            voteCountElement.textContent = newText;
        }
    }
}

// Show message to user
function showMessage(message, type) {
    // Create message element
    const messageElement = document.createElement('div');
    messageElement.className = `vote-message vote-message-${type}`;
    messageElement.textContent = message;
    
    // Style the message
    Object.assign(messageElement.style, {
        position: 'fixed',
        top: '20px',
        right: '20px',
        padding: '15px 20px',
        borderRadius: '4px',
        color: 'white',
        fontWeight: 'bold',
        zIndex: '1000',
        boxShadow: '0 2px 10px rgba(0,0,0,0.2)',
        opacity: '0',
        transform: 'translateX(100%)',
        transition: 'all 0.3s ease'
    });
    
    // Set background color based on type
    switch(type) {
        case 'success':
            messageElement.style.backgroundColor = '#28a745';
            break;
        case 'error':
            messageElement.style.backgroundColor = '#dc3545';
            break;
        case 'info':
            messageElement.style.backgroundColor = '#17a2b8';
            break;
        default:
            messageElement.style.backgroundColor = '#6c757d';
    }
    
    // Add to document
    document.body.appendChild(messageElement);
    
    // Animate in
    setTimeout(() => {
        messageElement.style.opacity = '1';
        messageElement.style.transform = 'translateX(0)';
    }, 10);
    
    // Remove after delay
    setTimeout(() => {
        messageElement.style.opacity = '0';
        messageElement.style.transform = 'translateX(100%)';
        
        // Remove element after transition
        setTimeout(() => {
            if (messageElement.parentNode) {
                messageElement.parentNode.removeChild(messageElement);
            }
        }, 300);
    }, 3000);
}

// Get user's voting statistics
function getUserVotingStats() {
    const votedItems = JSON.parse(sessionStorage.getItem('votedItems') || '[]');
    return {
        totalVotes: votedItems.length,
        votedItems: votedItems
    };
}

// Reset voting (for testing purposes)
function resetVoting() {
    sessionStorage.removeItem('votedItems');
    console.log('Voting data reset');
}

// Initialize vote counts (for demo purposes)
function initializeDemoVoteCounts() {
    // This would normally be handled by the server
    console.log('Initializing demo vote counts');
}

// Export functions that might be needed by other modules
window.VotingSystem = {
    initialize: initializeVotingSystem,
    getUserStats: getUserVotingStats,
    reset: resetVoting
};

console.log('Voting system JavaScript loaded successfully!');
