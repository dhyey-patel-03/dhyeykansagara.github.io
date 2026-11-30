/* ==========================================================================
   Dhyey Kansagara — Student Portfolio Scripts
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  // 1. Dynamic Footer Year
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 2. Close mobile navbar when a link is clicked
  const navLinks = document.querySelectorAll("#navbarContent .nav-link, #navbarContent .btn");
  const navbarCollapse = document.getElementById("navbarContent");
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (navbarCollapse && navbarCollapse.classList.contains("show")) {
        const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse) || new bootstrap.Collapse(navbarCollapse);
        bsCollapse.hide();
      }
    });
  });

  // 3. Projects Data (3 Projects Only)
  const projectsData = [
    {
      id: "umiya-jewellery",
      title: "UMIYA Jewellery",
      shortDescription: "Online Jewellery Shopping Website.",
      overview: "An online jewellery shopping website with product browsing, cart, checkout, and an admin panel.",
      about:
        "UMIYA Jewellery is a web-based e-commerce application built to support online jewellery browsing, user accounts, shopping cart management, order placement, and administrative store management.",
      technologies: ["PHP", "MySQL", "HTML", "CSS", "JavaScript"],
      features: [
        "Product listing and product categories",
        "User registration and login",
        "Shopping cart and checkout",
        "Order management",
        "Admin panel with product and stock management",
        "Database connectivity"
      ],
      developed: [
        "Frontend pages for product listing, cart, and checkout",
        "User authentication and order flow",
        "Admin panel for managing products, stock, and orders",
        "MySQL database integration"
      ],
      image: "assets/images/project-placeholder-1.svg",
      githubUrl: "" // [ADD GITHUB REPOSITORY LINK]
    },
    {
      id: "coffee-shop",
      title: "Coffee Shop Website",
      shortDescription: "Online Coffee Shop Website.",
      overview: "A responsive coffee shop website with menu display, user accounts, online ordering, and an admin panel.",
      about:
        "Coffee Shop Website is a responsive web application designed for browsing coffee menu items, registering/logging in, placing online orders, and managing orders through an admin panel.",
      technologies: ["HTML", "CSS", "JavaScript", "Bootstrap 5", "PHP", "MySQL"],
      features: [
        "Menu and product display",
        "User registration and login",
        "Online ordering features and order management",
        "Admin panel",
        "Responsive website design"
      ],
      developed: [
        "Responsive UI using HTML, CSS, JavaScript, and Bootstrap 5",
        "User registration, login, and ordering functionality",
        "Admin panel and MySQL database connectivity"
      ],
      image: "assets/images/project-placeholder-2.svg",
      githubUrl: "" // [ADD GITHUB REPOSITORY LINK]
    },
    {
      id: "qr-shield",
      title: "QR Shield – Fake QR Code Detection & Security Scanner",
      shortDescription: "QR Code Safety Checking Project.",
      overview: "A QR code security project for scanning QR codes via camera or image upload and checking whether they are safe or potentially fake.",
      about:
        "QR Shield is a security-focused project designed to help users scan QR codes using a camera or uploaded image, check whether a QR code is safe or potentially fake, display scan results, and maintain scan history.",
      technologies: ["Tech Stack: Add Confirmed Technologies"],
      features: [
        "Scan QR codes using a camera or uploaded image",
        "Check whether a QR code is safe or potentially fake",
        "Display scan results and maintain scan history",
        "User login and registration",
        "Admin panel"
      ],
      developed: [
        "QR code scanning via camera and image upload",
        "Safety check and scan result display",
        "Scan history tracking, user accounts, and admin panel"
      ],
      image: "assets/images/project-placeholder-3.svg",
      githubUrl: "" // [ADD GITHUB REPOSITORY LINK]
    }
  ];

  const projectsGrid = document.getElementById("projectsGrid");
  const modalEl = document.getElementById("projectDetailsModal");
  const projectModal = modalEl ? new bootstrap.Modal(modalEl) : null;

  if (projectsGrid) {
    projectsGrid.innerHTML = projectsData
      .map(
        (project) => `
      <div class="col-md-6 col-lg-4">
        <div class="glass-card project-card h-100 d-flex flex-column overflow-hidden" role="button" data-project-id="${project.id}">
          <div class="project-img-wrap">
            <img src="${project.image}" alt="${project.title}" class="img-fluid w-100" />
          </div>
          <div class="p-4 d-flex flex-column flex-grow-1">
            <h3 class="h5 fw-bold mb-2">${project.title}</h3>
            <p class="text-secondary-custom small mb-0">${project.shortDescription}</p>
          </div>
        </div>
      </div>
    `
      )
      .join("");

    projectsGrid.addEventListener("click", (e) => {
      const card = e.target.closest(".project-card");
      if (!card || !projectModal) return;

      const project = projectsData.find((p) => p.id === card.dataset.projectId);
      if (!project) return;

      document.getElementById("projectModalCategory").textContent = "Project Details";
      document.getElementById("projectModalTitle").textContent = project.title;
      document.getElementById("projectModalOverview").textContent = project.overview;
      document.getElementById("projectModalAbout").textContent = project.about;

      document.getElementById("projectModalFeatures").innerHTML = project.features
        .map((f) => `<li class="d-flex align-items-start gap-2"><i class="fa-solid fa-check text-accent-blue mt-1"></i><span>${f}</span></li>`)
        .join("");

      document.getElementById("projectModalDeveloped").innerHTML = project.developed
        .map((d) => `<li class="d-flex align-items-start gap-2"><i class="fa-solid fa-code text-accent-purple mt-1"></i><span>${d}</span></li>`)
        .join("");

      document.getElementById("projectModalTech").innerHTML = project.technologies
        .map((t) => `<span class="tech-tag">${t}</span>`)
        .join("");

      document.getElementById("projectModalGithubWrap").innerHTML = project.githubUrl
        ? `<a href="${project.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-accent btn-sm rounded-pill px-3">
            <i class="fa-brands fa-github me-2"></i>GitHub Repository
          </a>`
        : `<span class="btn btn-outline-glass btn-sm rounded-pill px-3 disabled opacity-75" aria-disabled="true">
            <i class="fa-brands fa-github me-2"></i>GitHub Repository Coming Soon
          </span>`;

      projectModal.show();
    });
  }
});
