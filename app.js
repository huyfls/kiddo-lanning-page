/**
 * KIDDO - Main JavaScript
 * Handles interactivity, scroll animations, floating particles.
 */

document.addEventListener('DOMContentLoaded', () => {

    // 1. Sticky Navbar
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.add('scrolled');
            navbar.classList.remove('scrolled'); // Force layout
            if(window.scrollY <= 50) navbar.classList.remove('scrolled');
        }
    });

    // 2. Initial Setup: Create Floating Background Shapes
    const shapesContainer = document.getElementById('floating-shapes-container');
    const shapeColors = ['#38b6ff', '#e42690', '#ffbd59', '#f6d200'];
    const shapeTypes = ['circle', 'square', 'triangle'];
    const numShapes = 12;

    for (let i = 0; i < numShapes; i++) {
        const shape = document.createElement('div');
        const type = shapeTypes[Math.floor(Math.random() * shapeTypes.length)];
        const color = shapeColors[Math.floor(Math.random() * shapeColors.length)];
        
        // Setup shape
        shape.style.position = 'absolute';
        shape.style.opacity = '0.3'; // Mờ để làm background
        shape.style.zIndex = '1';
        
        // Random size 30px -> 80px
        const size = Math.floor(Math.random() * 50) + 30;
        
        // Shape styling
        if (type === 'circle') {
            shape.style.width = size + 'px';
            shape.style.height = size + 'px';
            shape.style.borderRadius = '50%';
            shape.style.backgroundColor = color;
        } else if (type === 'square') {
            shape.style.width = size + 'px';
            shape.style.height = size + 'px';
            shape.style.borderRadius = '12px'; // Bo tròn chuẩn Kiddo
            shape.style.backgroundColor = color;
            shape.style.transform = `rotate(${Math.random() * 360}deg)`;
        } else if (type === 'triangle') {
            shape.style.width = '0';
            shape.style.height = '0';
            shape.style.borderLeft = `${size/2}px solid transparent`;
            shape.style.borderRight = `${size/2}px solid transparent`;
            shape.style.borderBottom = `${size}px solid ${color}`;
            shape.style.transform = `rotate(${Math.random() * 360}deg)`;
        }

        // Random position
        const posX = Math.random() * 100;
        const posY = Math.random() * 100;
        shape.style.left = `${posX}vw`;
        shape.style.top = `${posY}vh`;

        // Animation setup
        const duration = Math.random() * 10 + 10; // 10s - 20s
        const delay = Math.random() * -20; // Random offset start
        
        shape.animate([
            { transform: `translate(0, 0) rotate(0deg)` },
            { transform: `translate(${Math.random() * 100 - 50}px, ${Math.random() * -100 - 50}px) rotate(180deg)` },
            { transform: `translate(0, 0) rotate(360deg)` }
        ], {
            duration: duration * 1000,
            iterations: Infinity,
            delay: delay * 1000,
            easing: 'ease-in-out'
        });

        shapesContainer.appendChild(shape);
    }

    // 3. Product Filtering
    const filterBtns = document.querySelectorAll('.filter-btn');
    const products = document.querySelectorAll('.product-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            products.forEach(product => {
                if (filterValue === 'all' || product.getAttribute('data-category') === filterValue) {
                    product.style.display = 'block';
                    product.style.animation = 'fadeIn 0.5s ease forwards';
                } else {
                    product.style.display = 'none';
                }
            });
        });
    });

    // 4. Newsletter Form Validation
    const form = document.getElementById('newsletter-form');
    const msg = document.getElementById('form-msg');
    
    if(form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('email-input').value;
            if(email) {
                msg.style.color = '#e42690';
                msg.style.marginTop = '10px';
                msg.textContent = 'Cảm ơn bố mẹ! Mã giảm giá đã được gửi vào email.';
                form.reset();
            }
        });
    }
});
