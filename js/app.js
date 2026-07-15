document.addEventListener('DOMContentLoaded', () => {
    // 1. Intersection Observer
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.reveal-text, .fade-up, .scale-in');
    animatedElements.forEach(el => observer.observe(el));

    // 2. Dynamic Navbar
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 20) {
            navbar.style.background = 'rgba(3, 3, 5, 0.9)';
        } else {
            navbar.style.background = 'rgba(3, 3, 5, 0.8)';
        }
    });

    // 3. Custom AI Cursor
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorGlow = document.querySelector('.cursor-glow');
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;

    window.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        // Dot follows instantly
        cursorDot.style.left = `${mouseX}px`;
        cursorDot.style.top = `${mouseY}px`;
        
        // Glow trails slightly
        setTimeout(() => {
            cursorGlow.style.left = `${mouseX}px`;
            cursorGlow.style.top = `${mouseY}px`;
        }, 50);
    });

    // Hover effects for cursor
    const interactables = document.querySelectorAll('a, button, .feature-card, .skill-tag');
    interactables.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursorGlow.style.width = '60px';
            cursorGlow.style.height = '60px';
            cursorGlow.style.backgroundColor = 'rgba(0, 229, 255, 0.1)';
            cursorGlow.style.borderColor = '#00e5ff';
            cursorDot.style.transform = 'translate(-50%, -50%) scale(1.5)';
            cursorDot.style.backgroundColor = '#d500f9';
        });
        el.addEventListener('mouseleave', () => {
            cursorGlow.style.width = '40px';
            cursorGlow.style.height = '40px';
            cursorGlow.style.backgroundColor = 'transparent';
            cursorGlow.style.borderColor = 'rgba(0, 229, 255, 0.5)';
            cursorDot.style.transform = 'translate(-50%, -50%) scale(1)';
            cursorDot.style.backgroundColor = '#fff';
        });
    });

    // 3D Parallax Effect for Photo
    const mockupFrame = document.querySelector('.mockup-frame');
    if (mockupFrame) {
        document.addEventListener('mousemove', (e) => {
            const rect = mockupFrame.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;
            
            // Sensitivitas pergerakan (dibagi 15) dan invert sumbu Y untuk efek realistis
            const rotateY = (e.clientX - centerX) / 15;
            const rotateX = -(e.clientY - centerY) / 15;
            
            // Limit rotasi maksimal 20 derajat
            const clampedX = Math.max(-20, Math.min(20, rotateX));
            const clampedY = Math.max(-20, Math.min(20, rotateY));
            
            mockupFrame.style.transform = `perspective(1000px) rotateX(${clampedX}deg) rotateY(${clampedY}deg)`;
        });

        // Kembalikan ke posisi semula saat mouse keluar dari area window
        document.addEventListener('mouseleave', () => {
            mockupFrame.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg)`;
        });
    }

    // 4. Petir/Jaringan AI (Lightning/Network Effect) pada Canvas
    const canvas = document.getElementById('lightning-bg');
    if(canvas) {
        const ctx = canvas.getContext('2d');
        let width, height;
        let nodes = [];
        let codeParticles = [];
        const codeStrings = ['const', 'let', '=>', 'function()', '<div>', '{}', '[]', 'async', 'await', 'return', 'import', 'npm', 'React', 'Vue', 'Pinia', 'console.log()'];

        function resize() {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
            initNodes();
        }

        function initNodes() {
            nodes = [];
            codeParticles = [];
            // Buat node berdasarkan ukuran layar (dikurangi kerapatannya agar lebih bersih)
            const numNodes = Math.floor((width * height) / 25000);
            for(let i = 0; i < numNodes; i++) {
                nodes.push({
                    x: Math.random() * width,
                    y: Math.random() * height,
                    vx: (Math.random() - 0.5) * 1.5,
                    vy: (Math.random() - 0.5) * 1.5
                });
            }
            
            // Buat efek floating code texts
            const numParticles = Math.floor((width * height) / 20000); // Lebih banyak teks
            for(let i = 0; i < numParticles; i++) {
                codeParticles.push({
                    x: Math.random() * width,
                    y: Math.random() * height,
                    text: codeStrings[Math.floor(Math.random() * codeStrings.length)],
                    vy: Math.random() * -1 - 0.5, // bergerak lebih cepat ke atas
                    opacity: Math.random() * 0.25 + 0.05, // transparansi diturunkan (0.05 - 0.3)
                    size: Math.random() * 8 + 10 // ukuran font sedikit dikecilkan (10 - 18px)
                });
            }
        }

        window.addEventListener('resize', resize);
        resize();

        // Fungsi menggambar petir/kilat dari node ke kursor
        function drawLightning(x1, y1, x2, y2) {
            ctx.beginPath();
            ctx.moveTo(x1, y1);
            let segments = 6;
            let dx = (x2 - x1) / segments;
            let dy = (y2 - y1) / segments;
            
            for(let i = 1; i < segments; i++) {
                let nx = x1 + dx * i + (Math.random() - 0.5) * 30; // Random jaggedness
                let ny = y1 + dy * i + (Math.random() - 0.5) * 30;
                ctx.lineTo(nx, ny);
            }
            ctx.lineTo(x2, y2);
            
            // Warna petir neon cyan
            ctx.strokeStyle = `rgba(0, 229, 255, ${Math.random() * 0.6 + 0.4})`;
            ctx.lineWidth = Math.random() > 0.7 ? 2 : 1;
            
            ctx.shadowBlur = 15;
            ctx.shadowColor = '#00e5ff';
            ctx.stroke();
            ctx.shadowBlur = 0;
        }

        function animate() {
            ctx.clearRect(0, 0, width, height);
            
            // Animasi Floating Code Texts
            codeParticles.forEach(p => {
                p.y += p.vy;
                // Jika keluar dari atas layar, reset posisinya di bawah
                if (p.y < -30) {
                    p.y = height + 30;
                    p.x = Math.random() * width;
                    p.text = codeStrings[Math.floor(Math.random() * codeStrings.length)];
                }
                ctx.fillStyle = `rgba(0, 229, 255, ${p.opacity})`; // Warna Cyan neon agar kontras
                ctx.font = `bold ${p.size}px monospace`; // Font tebal dan fallback aman
                ctx.fillText(p.text, p.x, p.y);
            });
            
            // Update node position
            nodes.forEach(node => {
                node.x += node.vx;
                node.y += node.vy;
                
                // Pantulkan node di ujung layar
                if(node.x < 0 || node.x > width) node.vx *= -1;
                if(node.y < 0 || node.y > height) node.vy *= -1;
                
                // Gambar node
                ctx.beginPath();
                ctx.arc(node.x, node.y, 1.5, 0, Math.PI*2);
                ctx.fillStyle = 'rgba(0, 229, 255, 0.4)';
                ctx.fill();
            });

            // Hubungkan node terdekat (efek jaringan AI)
            for(let i = 0; i < nodes.length; i++) {
                for(let j = i + 1; j < nodes.length; j++) {
                    const dist = Math.hypot(nodes[i].x - nodes[j].x, nodes[i].y - nodes[j].y);
                    if(dist < 120) {
                        ctx.beginPath();
                        ctx.moveTo(nodes[i].x, nodes[i].y);
                        ctx.lineTo(nodes[j].x, nodes[j].y);
                        ctx.strokeStyle = `rgba(0, 229, 255, ${1 - dist/120})`;
                        ctx.lineWidth = 0.5;
                        ctx.stroke();
                    }
                }
                
                // Interaksi Petir dari Cursor ke Node terdekat
                const distToMouse = Math.hypot(nodes[i].x - mouseX, nodes[i].y - mouseY);
                if(distToMouse < 250) {
                    // Kesempatan acak untuk menembakkan petir jika kursor dekat
                    if(Math.random() > 0.92) {
                        drawLightning(nodes[i].x, nodes[i].y, mouseX, mouseY);
                    }
                }
            }
            
            requestAnimationFrame(animate);
        }
        animate();
    }
});
