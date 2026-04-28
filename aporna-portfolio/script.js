// Typing Effect
const typingText = document.getElementById('typing-text');
const roles = ['MERN Stack Solutions', 'Full Stack Applications', 'Django Backends', 'User Centered Experiences'];
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typeSpeed = 100;

function type() {
    const currentRole = roles[roleIndex];
    
    if (isDeleting) {
        typingText.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
        typeSpeed = 50;
    } else {
        typingText.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
        typeSpeed = 100;
    }

    if (!isDeleting && charIndex === currentRole.length) {
        isDeleting = true;
        typeSpeed = 2000; // Pause at the end
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        typeSpeed = 500;
    }

    setTimeout(type, typeSpeed);
}

// Reveal Animation on Scroll
const revealElements = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, {
    threshold: 0.1
});

revealElements.forEach(el => revealObserver.observe(el));

// Smooth Scroll for Navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Project Details Data
const projectDetails = {
    'tech-portal': {
        title: 'Technology Evolution Portal',
        description: 'A MERN-based web platform providing centralized access to technology trends, structured learning resources, tutorials, and career events with role-based authentication.',
        features: [
            'Developed full-stack features using React.js, Node.js, Express.js, and MongoDB.',
            'Implemented secure authentication and role-based authorization using JWT and Firebase.',
            'Designed responsive UI using Tailwind CSS and DaisyUI.',
            'Built RESTful APIs for tutorials, roadmaps, and technology events.',
            'Implemented role-based dashboards and optimized data fetching using Axios and TanStack Query.'
        ],
        tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'Firebase', 'Tailwind CSS', 'TanStack Query']
    },
    'hero-app': {
        title: 'Hero App',
        description: 'A dynamic React app for displaying trending apps with detailed pages and advanced user features.',
        features: [
            'Built a dynamic React app for displaying trending apps with detailed pages.',
            'Implemented search, sorting, and routing using React Router.',
            'Designed responsive UI using Tailwind CSS and DaisyUI with React Icons.',
            'Optimized components and state management for better performance.'
        ],
        tech: ['React.js', 'Tailwind CSS', 'DaisyUI', 'React Router', 'React Icons']
    },
    'english-janala': {
        title: 'English Janala',
        description: 'An API-driven vocabulary learning web application with level-based navigation and audio features.',
        features: [
            'Developed an API-driven vocabulary learning web application with level-based navigation.',
            'Implemented dynamic word cards with meanings, pronunciation, and modal details.',
            'Integrated real-time search for quick and efficient word lookup.',
            'Built a personalized word-saving feature to enhance user engagement.',
            'Used Web Speech API for audio pronunciation to improve accessibility.'
        ],
        tech: ['React.js', 'JavaScript', 'Tailwind CSS', 'DaisyUI', 'Web Speech API', 'REST API']
    }
};

// Modal Logic
const modal = document.getElementById('project-modal');
const modalBody = document.getElementById('modal-body');
const closeBtn = document.querySelector('.close-btn');

document.querySelectorAll('.btn-details').forEach(button => {
    button.addEventListener('click', () => {
        const projectId = button.getAttribute('data-project');
        const project = projectDetails[projectId];
        
        if (project) {
            modalBody.innerHTML = `
                <h2>${project.title}</h2>
                <p>${project.description}</p>
                <h3>Key Features</h3>
                <ul>
                    ${project.features.map(feature => `<li>${feature}</li>`).join('')}
                </ul>
                <div class="tech-stack">
                    ${project.tech.map(t => `<span>${t}</span>`).join('')}
                </div>
            `;
            modal.style.display = 'block';
            document.body.style.overflow = 'hidden'; // Prevent scrolling
        }
    });
});

closeBtn.addEventListener('click', () => {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
});

window.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});

// Start Animation
document.addEventListener('DOMContentLoaded', () => {
    type();
});
