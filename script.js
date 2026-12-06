/* COP3835 Final Project - Jimena Molina */

const menuButton = document.getElementById("menu-button");
const navigation = document.getElementById("primary-navigation");
const themeButton = document.getElementById("theme-button");
const projectGallery = document.getElementById("project-gallery");
const contactForm = document.getElementById("contact-form");
const formFeedback = document.getElementById("form-feedback");

let currentTheme = "light";

const projects = [
    {
        title: "Accessible & Interactive Website",
        description: "A responsive website project using semantic HTML, accessible media, form validation, JavaScript events, and DOM feedback.",
        goal: "Build an accessible interactive site that works across screen sizes and provides clear form feedback.",
        result: "Demonstrated semantic structure, accessible interaction, responsive design, and client-side validation.",
        image: "images/project1.jpg",
        alt: "Project preview for an accessible and interactive website assignment",
        tags: ["HTML5", "CSS3", "JavaScript", "Accessibility"]
    },
    {
        title: "UI/UX Responsive Website Redesign",
        description: "A mobile-friendly redesign focused on navigation, visual hierarchy, responsive layout, dark mode, and accessible interaction.",
        goal: "Improve a website's usability and visual hierarchy while keeping navigation clear on mobile and desktop.",
        result: "Applied responsive UI/UX decisions, accessible navigation, and a consistent light/dark interface.",
        image: "images/project2.jpg",
        alt: "Project preview for a responsive UI and UX website redesign",
        tags: ["UI/UX", "Responsive Design", "Accessibility"]
    },
    {
        title: "Web Performance & SEO Optimization",
        description: "A performance-focused project using responsive images, lazy loading, semantic HTML, SEO metadata, and browser testing.",
        goal: "Reduce unnecessary page weight and strengthen discoverability without sacrificing usability.",
        result: "Used optimized JPG images, lazy loading, semantic markup, SEO metadata, and browser testing techniques.",
        image: "images/project3.jpg",
        alt: "Project preview for a web performance and SEO optimization lab",
        tags: ["Performance", "SEO", "DevTools"]
    }
];

const projectJson = JSON.stringify(projects);
const parsedProjects = JSON.parse(projectJson);

function setMenuState(isOpen) {
    navigation.classList.toggle("is-open", isOpen);
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.textContent = isOpen ? "Close Menu" : "Menu";
}

function renderProjects(projectList) {
    projectGallery.textContent = "";

    projectList.forEach(function(project) {
        const article = document.createElement("article");
        article.className = "project-card";

        const image = document.createElement("img");
        image.className = "project-image";
        image.src = project.image;
        image.alt = project.alt;
        image.width = 960;
        image.height = 540;
        image.loading = "lazy";

        const title = document.createElement("h3");
        title.textContent = project.title;

        const description = document.createElement("p");
        description.textContent = project.description;

        const goal = document.createElement("p");
        goal.innerHTML = "<strong>Goal:</strong> " + project.goal;

        const result = document.createElement("p");
        result.innerHTML = "<strong>Result:</strong> " + project.result;

        const tagList = document.createElement("div");
        tagList.className = "project-tags";
        tagList.setAttribute("aria-label", "Project technologies");

        project.tags.forEach(function(tag) {
            const tagElement = document.createElement("span");
            tagElement.className = "project-tag";
            tagElement.textContent = tag;
            tagList.appendChild(tagElement);
        });

        article.append(image, title, description, goal, result, tagList);
        projectGallery.appendChild(article);
    });
}

function toggleTheme() {
    const isDark = document.body.classList.toggle("dark-theme");
    currentTheme = isDark ? "dark" : "light";

    themeButton.textContent = isDark ? "Light Mode" : "Dark Mode";
    themeButton.setAttribute("aria-pressed", String(isDark));
}

function showFieldError(fieldId, message) {
    const messageElement = document.getElementById(fieldId + "-error");

    if (messageElement) {
        messageElement.textContent = message;
    }
}

function validateContactForm(event) {
    event.preventDefault();

    const formData = new FormData(contactForm);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const message = String(formData.get("message") || "").trim();
    const reason = String(formData.get("reason") || "");
    const interest = String(formData.get("interest") || "");
    const includeCopy = formData.get("copy") === "on";

    let isValid = true;

    showFieldError("name", "");
    showFieldError("email", "");
    showFieldError("message", "");

    if (name.length < 3 || name.length > 40) {
        showFieldError("name", "Please enter a name between 3 and 40 characters.");
        isValid = false;
    }

    if (!email || !contactForm.elements.email.validity.valid) {
        showFieldError("email", "Please enter a valid email address.");
        isValid = false;
    }

    if (message.length < 10) {
        showFieldError("message", "Please enter a message with at least 10 characters.");
        isValid = false;
    }

    if (!reason || !interest) {
        isValid = false;
    }

    if (!isValid) {
        formFeedback.className = "form-feedback error";
        formFeedback.textContent =
            "Please review the form. All required fields must be completed correctly.";
        return;
    }

    let confirmation =
        "Thanks, " + name + "! Your message has been validated successfully.";

    if (includeCopy) {
        confirmation += " Preview: " + message;
    }

    formFeedback.className = "form-feedback success";
    formFeedback.textContent = confirmation;
}

menuButton.addEventListener("click", function() {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    setMenuState(!isOpen);
});

themeButton.addEventListener("click", toggleTheme);
contactForm.addEventListener("submit", validateContactForm);

contactForm.addEventListener("reset", function() {
    window.setTimeout(function() {
        formFeedback.className = "form-feedback";
        formFeedback.textContent = "";
        showFieldError("name", "");
        showFieldError("email", "");
        showFieldError("message", "");
    }, 0);
});

navigation.addEventListener("click", function(event) {
    if (event.target.matches("a") && window.innerWidth < 1000) {
        setMenuState(false);
    }
});

window.addEventListener("resize", function() {
    if (window.innerWidth >= 1000) {
        setMenuState(false);
    }
});

renderProjects(parsedProjects);
document.getElementById("current-year").textContent = new Date().getFullYear();

console.log("Project data as JSON:", projectJson);
console.log("Current theme:", currentTheme);
