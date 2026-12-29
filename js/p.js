const words = ["Python Full Stack Developer", "MCA Graduate", "Problem Solver", "Tech Enthusiast"];
        let i = 0, j = 0, isDeleting = false;
        function type() {
            const current = words[i];
            document.getElementById("typing-text").textContent = isDeleting ? current.substring(0, j--) : current.substring(0, j++);
            if (!isDeleting && j > current.length) { isDeleting = true; setTimeout(type, 1500); return; }
            if (isDeleting && j < 0) { isDeleting = false; i = (i + 1) % words.length; }
            setTimeout(type, isDeleting ? 50 : 100);
        }
        type();
const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    if (entry.target.id === 'about') {
                        document.querySelectorAll('.progress-bar').forEach(bar => {
                            bar.style.width = bar.getAttribute('data-width') + '%';
                        });
                    }
                }
            });
        }, { threshold: 0.2 });

        document.querySelectorAll('.reveal').forEach(el => observer.observe(el));