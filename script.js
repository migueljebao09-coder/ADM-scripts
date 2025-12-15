// Toggle code visibility
function toggleCode(cardId) {
    const codeContainer = document.getElementById(`code-${cardId}`);
    const button = event.target.closest('.btn-reveal');

    if (codeContainer.classList.contains('active')) {
        codeContainer.classList.remove('active');
        button.querySelector('.btn-text').textContent = 'Revelar Script';
    } else {
        codeContainer.classList.add('active');
        button.querySelector('.btn-text').textContent = 'Ocultar Script';

        // Add a small animation
        codeContainer.style.animation = 'fadeInUp 0.4s ease-out';
        setTimeout(() => {
            codeContainer.style.animation = '';
        }, 400);
    }
}

// Copy code to clipboard
async function copyCode(cardId) {
    const codeContainer = document.getElementById(`code-${cardId}`);
    const codeText = codeContainer.querySelector('code').textContent;
    const button = event.target.closest('.btn-copy');
    const buttonText = button.querySelector('.btn-text');
    const originalText = buttonText.textContent;

    try {
        await navigator.clipboard.writeText(codeText);

        // Visual feedback
        button.classList.add('copied');
        buttonText.textContent = '✓ Copiado!';

        // Create success animation
        createSuccessParticles(button);

        // Reset button after 2 seconds
        setTimeout(() => {
            button.classList.remove('copied');
            buttonText.textContent = originalText;
        }, 2000);

    } catch (err) {
        console.error('Erro ao copiar:', err);
        buttonText.textContent = '✗ Erro';

        setTimeout(() => {
            buttonText.textContent = originalText;
        }, 2000);
    }
}

// Create success particles effect
function createSuccessParticles(button) {
    const rect = button.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    for (let i = 0; i < 12; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'fixed';
        particle.style.left = centerX + 'px';
        particle.style.top = centerY + 'px';
        particle.style.width = '6px';
        particle.style.height = '6px';
        particle.style.borderRadius = '50%';
        particle.style.background = '#10b981';
        particle.style.pointerEvents = 'none';
        particle.style.zIndex = '9999';

        document.body.appendChild(particle);

        const angle = (i / 12) * Math.PI * 2;
        const velocity = 100;
        const vx = Math.cos(angle) * velocity;
        const vy = Math.sin(angle) * velocity;

        let posX = 0;
        let posY = 0;
        let opacity = 1;

        const animate = () => {
            posX += vx * 0.016;
            posY += vy * 0.016;
            opacity -= 0.02;

            particle.style.transform = `translate(${posX}px, ${posY}px)`;
            particle.style.opacity = opacity;

            if (opacity > 0) {
                requestAnimationFrame(animate);
            } else {
                particle.remove();
            }
        };

        requestAnimationFrame(animate);
    }
}

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add parallax effect to hero section
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');

    if (hero) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
        hero.style.opacity = 1 - scrolled / 500;
    }
});

// Lazy load images with fade-in effect
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.style.opacity = '0';
                img.style.transition = 'opacity 0.5s ease';

                img.onload = () => {
                    img.style.opacity = '1';
                };

                if (img.complete) {
                    img.style.opacity = '1';
                }

                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[loading="lazy"]').forEach(img => {
        imageObserver.observe(img);
    });
}

// Add keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + K to focus search (if you add search later)
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        console.log('Search shortcut pressed');
    }

    // Escape to close all open code containers
    if (e.key === 'Escape') {
        document.querySelectorAll('.code-container.active').forEach(container => {
            container.classList.remove('active');
            const cardId = container.id.split('-')[1];
            const button = document.querySelector(`[onclick="toggleCode(${cardId})"]`);
            if (button) {
                button.querySelector('.btn-text').textContent = 'Revelar Script';
            }
        });
    }
});

// Console message
console.log('%c🚀 ScriptHub loaded successfully!', 'color: #6366f1; font-size: 16px; font-weight: bold;');
console.log('%c⚡ Developed with modern web technologies', 'color: #8b5cf6; font-size: 12px;');
