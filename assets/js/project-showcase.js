const sampleProjects = [
    {
        id: 'project-1',
        title: 'Real-Time Digit Recognition with Neural Network',
        description: 'Based on a convolutional neural network model using Python and TensorFlow.',
        videoUrl: 'assets/vid/number_recognition.webm',
        videoType: 'video/webm',
        skills: ['Python', 'TensorFlow', 'Keras', 'Deep Learning']
    },
    {
        id: 'project-2',
        title: 'Python Automatic Data Scraping Tool',
        description: 'Uses either AI models or manual input to identify relevant data and extract it using the Scrapy library.',
        videoUrl: 'assets/vid/python_scraper.webm',
        videoType: 'video/webm',
        skills: ['Python', 'Scrapy', 'AI', 'Data Extraction']
    },
    {
        id: 'project-3',
        title: 'Brick 99',
        description: 'An arcade brick breaker game developed in Unity for mobile. <a href="#0">Store link coming soon</a>',
        videoUrl: 'assets/vid/brick_99.webm',
        videoType: 'video/webm',
        skills: ['Unity', 'C#', 'Mobile Game']
    },
    {
        id: 'rune-emblem',
        title: 'Rune Emblem',
        description: 'A turn based strategy game that uses pathfinding and manages complex data, like all the character stats, skills, modifiers, class traits, inventory and more.',
        videoUrl: 'assets/vid/rune_emblem.webm',
        videoType: 'video/webm',
        skills: ['Unity', 'C#', 'Cloud Save', 'Game Development']
    },
    {
        id: 'project-4',
        title: 'Tower Defense',
        description: 'A tower defense game built in Unity that saves player progress and stats on the cloud. Features dynamic enemy waves and infinite scalable difficulty.',
        videoUrl: 'assets/vid/tower_defense.webm',
        videoType: 'video/webm',
        skills: ['Unity', 'C#', 'Cloud Save', 'Game Design', 'Enemy Waves', 'Scaling']
    }
];

document.addEventListener("DOMContentLoaded", () => {
    let currentIndex = 0;
    const projects = sampleProjects;

    const projectTitleEl = document.getElementById("project-title");
    const projectCardContainerEl = document.getElementById("project-card-container");
    const dotsContainerEl = document.getElementById("dots");

    const prevBtn = document.getElementById("prev-btn");
    const nextBtn = document.getElementById("next-btn");
    const prevBtnBottom = document.getElementById("prev-btn-bottom");
    const nextBtnBottom = document.getElementById("next-btn-bottom");

    function renderProject(index) {
        const project = projects[index];
        projectTitleEl.textContent = project.title;

        let mediaHtml;
        if (project.videoUrl) {
            if (project.videoType === 'iframe') {
                mediaHtml = `<iframe src="${project.videoUrl}" title="${project.title}" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" allowFullScreen></iframe>`;
            } else {
                mediaHtml = `
            <video autoplay loop muted playsinline>
              <source src="${project.videoUrl}" type="${project.videoType}" />
              Your browser does not support the video tag.
            </video>
          `;
            }
        } else {
            mediaHtml = `<img src="${project.imageDark}" alt="${project.title}" />`;
        }

        const skillsHtml = project.skills.length
            ? project.skills.map(skill => `<div class="skill-tag">${skill}</div>`).join('')
            : '<div class="no-skills">No skills listed</div>';

        projectCardContainerEl.innerHTML = `
        <div class="project-card">
          <div class="project-media">
            ${mediaHtml}
          </div>
          <aside class="project-sidebar">
            <div class="sidebar-section">
              <div class="skills-container">
                ${skillsHtml}
              </div>
            </div>
            <div class="sidebar-section">
              <div class="project-info">
                <p>${project.description}</p>
              </div>
              <div class="live-view-section">
                <a href="#" class="live-view-link" onclick="event.preventDefault()">View more</a>
              </div>
            </div>
          </aside>
        </div>
      `;

        renderDots(index);
    }

    function renderDots(activeIndex) {
        dotsContainerEl.innerHTML = '';
        projects.forEach((_, i) => {
            const dot = document.createElement('button');
            dot.classList.add('dot');
            if (i === activeIndex) {
                dot.classList.add('active');
            }
            dot.setAttribute('aria-label', `Go to project ${i + 1}`);
            dot.addEventListener('click', () => {
                currentIndex = i;
                renderProject(currentIndex);
            });
            dotsContainerEl.appendChild(dot);
        });
    }

    function prevProject() {
        currentIndex = (currentIndex - 1 + projects.length) % projects.length;
        renderProject(currentIndex);
    }

    function nextProject() {
        currentIndex = (currentIndex + 1) % projects.length;
        renderProject(currentIndex);
    }

    prevBtn.addEventListener("click", prevProject);
    nextBtn.addEventListener("click", nextProject);
    prevBtnBottom.addEventListener("click", prevProject);
    nextBtnBottom.addEventListener("click", nextProject);

    renderProject(currentIndex);
});
