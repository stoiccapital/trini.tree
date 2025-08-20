// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    
    // Get all link cards
    const linkCards = document.querySelectorAll('.link-card');
    
    // Add click event listeners to each link card
    linkCards.forEach(card => {
        card.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Get the link ID to identify which link was clicked
            const linkId = this.id;
            
            // Add a temporary click effect
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
            
            // Handle different links (you can replace these URLs with your actual links)
            handleLinkClick(linkId);
        });
        
        // Add hover sound effect (optional - creates a subtle interaction)
        card.addEventListener('mouseenter', function() {
            this.style.cursor = 'pointer';
        });
    });
    
    // Function to handle different link clicks
    function handleLinkClick(linkId) {
        let url = '#';
        let message = '';
        
        switch(linkId) {
            case 'amazon-link':
                url = 'https://amazon.com'; // Replace with your Amazon storefront link
                message = 'Opening Amazon Storefront...';
                break;
            case 'ugc-link':
                url = '#'; // Replace with your UGC portfolio link
                message = 'Opening UGC Portfolio...';
                break;
            case 'skincare-link':
                url = 'https://yesstyle.com'; // Replace with your YesStyle skincare favorites link
                message = 'Opening Skincare Favourites...';
                break;
            case 'instagram-link':
                url = 'https://www.instagram.com/trinley.core/';
                message = 'Opening Instagram...';
                break;
            case 'tiktok-link':
                url = 'https://www.tiktok.com/@tinley.n';
                message = 'Opening TikTok...';
                break;
        }
        
        // Show a brief message (optional)
        showMessage(message);
        
        // Open the link after a short delay for better UX
        setTimeout(() => {
            if (url !== '#') {
                window.open(url, '_blank');
            }
        }, 300);
    }
    
    // Function to show temporary messages
    function showMessage(text) {
        // Create message element
        const message = document.createElement('div');
        message.textContent = text;
        message.style.cssText = `
            position: fixed;
            top: 20px;
            left: 50%;
            transform: translateX(-50%);
            background: rgba(106, 67, 49, 0.9);
            color: #FFFFFF;
            padding: 12px 24px;
            border-radius: 25px;
            font-size: 14px;
            font-weight: 500;
            z-index: 1000;
            opacity: 0;
            transition: opacity 0.3s ease;
        `;
        
        document.body.appendChild(message);
        
        // Fade in
        setTimeout(() => {
            message.style.opacity = '1';
        }, 10);
        
        // Fade out and remove
        setTimeout(() => {
            message.style.opacity = '0';
            setTimeout(() => {
                document.body.removeChild(message);
            }, 300);
        }, 2000);
    }
    
    // Add smooth scroll behavior for better UX
    document.documentElement.style.scrollBehavior = 'smooth';
    
    // Add loading animation
    window.addEventListener('load', function() {
        document.body.style.opacity = '0';
        document.body.style.transition = 'opacity 0.5s ease';
        
        setTimeout(() => {
            document.body.style.opacity = '1';
        }, 100);
    });
    
    // Add keyboard navigation support
    document.addEventListener('keydown', function(e) {
        const linkCards = document.querySelectorAll('.link-card');
        const currentIndex = Array.from(linkCards).findIndex(card => 
            card === document.activeElement
        );
        
        switch(e.key) {
            case 'ArrowDown':
                e.preventDefault();
                const nextIndex = (currentIndex + 1) % linkCards.length;
                linkCards[nextIndex].focus();
                break;
            case 'ArrowUp':
                e.preventDefault();
                const prevIndex = currentIndex <= 0 ? linkCards.length - 1 : currentIndex - 1;
                linkCards[prevIndex].focus();
                break;
            case 'Enter':
            case ' ':
                if (document.activeElement.classList.contains('link-card')) {
                    e.preventDefault();
                    document.activeElement.click();
                }
                break;
        }
    });
    
    // Make link cards focusable for accessibility
    linkCards.forEach(card => {
        card.setAttribute('tabindex', '0');
        card.setAttribute('role', 'button');
        card.setAttribute('aria-label', card.querySelector('.link-text').textContent);
    });
    
});

 