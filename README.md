# Fatimah Bahri | Personal Portfolio

A responsive personal portfolio website that showcases my background, skills, design projects, and creative work across integrated design, web development, 3D modeling, and digital fabrication.

## Project Overview

This portfolio was developed as the final project for Assignment 4. The website brings my creative and technical work together in one organized platform that is easy to explore, maintain, and expand.

The project focuses on combining visual design with front-end development to create a professional online portfolio ready to share with potential employers, collaborators, and academic reviewers.

## Main Features

- Responsive layout for desktop, tablet, and mobile screens.
- Home page with personal introduction and featured visual elements.
- About page presenting my background, skills, and interests.
- Projects page with dynamically generated project cards.
- Project categories and filtering functionality.
- Contact page with an interactive contact form.
- Form validation for required fields and email format.
- Light and dark theme switching.
- Reusable header and footer components across all pages.
- External quote API integration.
- Loading, timeout, and error handling for API requests.
- Optimized images using WebP format where possible.
- Lazy loading for project images.
- Accessible image descriptions using meaningful `alt` attributes.
- Keyboard-friendly navigation and visible focus states.
- Consistent typography, colors, spacing, and visual styling.
- Modular file structure that makes future updates easier.

## Featured Projects

The portfolio includes selected projects from different areas of design:

- **Travel Phone Holder**  
  A 3D-printed product designed to provide a comfortable and hands-free phone experience while traveling.

- **Nabeeh**  
  A smart safety concept that detects camel crossings and alerts drivers to nearby hazards.

- **Light of the Stars**  
  A 3D game environment inspired by the desert landscape and atmosphere of AlUla.

- **MushRoomy**  
  A 3D environment design project based on imaginative storytelling and organic forms.

- **The Night Wolf**  
  A character design and physical prototyping project developed through sketching and model making.

## Website Structure

```text
FatimahBahri-Assignment4/
│
├── index.html
├── about.html
├── projects.html
├── contact.html
│
├── css/
│   ├── base.css
│   ├── components.css
│   └── pages.css
│
├── js/
│   ├── api.js
│   ├── contact.js
│   ├── home.js
│   ├── main.js
│   ├── projects-page.js
│   ├── projects.js
│   └── state.js
│
├── assets/
│   ├── images/
│   ├── icons/
│   └── fonts/
│
├── data/
│   └── projects.json
│
├── docs/
│   ├── ai-usage-report.md
│   └── technical-documentation.md
│
├── favicon.svg
├── README.md
└── .gitignore

Technologies Used
- HTML5
- CSS3
- JavaScript
- Web Components
- Fetch API
- JSON
- Responsive CSS Grid and Flexbox
- CSS Custom Properties
- Git and GitHub
- GitHub Pages
Code Organization
HTML
The HTML files define the main pages of the website:
- index.html: Home page and personal introduction.
- about.html: Background, skills, and interests.
- projects.html: Project categories and dynamic project cards.
- contact.html: Contact form and communication details.
Reusable custom elements are used across the website:
<site-header></site-header>
<site-footer></site-footer>

This keeps the navigation and footer consistent and avoids repeating the same markup on every page.
CSS
The CSS is divided into three files:
- base.css: Global reset, typography, colors, themes, and design variables.
- components.css: Reusable components such as the navbar, buttons, footer, greeting, and cards.
- pages.css: Page-specific layouts for the home, about, projects, and contact pages.
CSS custom properties are used to maintain a consistent visual system:
:root {
  --bg: #faf9f6;
  --text: #000000;
  --accent: #5c171d;
  --accent-hover: #a66369;
  --surface: #ffffff;
}

JavaScript
JavaScript is separated into focused modules:
- main.js: General initialization and shared interactions.
- home.js: Home page interactions.
- projects.js: Project data and project card generation.
- projects-page.js: Filtering and sorting project cards.
- contact.js: Contact form validation and submission feedback.
- api.js: External quote API requests and error handling.
- state.js: Shared application state.
- Component files: Reusable header and footer functionality.
Dynamic Project Cards
Project information is stored in a structured JSON file and displayed dynamically. This makes it possible to add or update projects without rewriting the HTML structure.
projects.forEach((project) => {
  const card = document.createElement("article");

  card.className = "project-card";
  card.innerHTML = `
    <img
      src="${project.image}"
      alt="${project.title}"
      loading="lazy"
    >
    <h2>${project.title}</h2>
    <p>${project.description}</p>
  `;

  projectsGrid.appendChild(card);
});

API Integration
The website uses an external quote API to display dynamic content in the footer.

The API functionality includes:
- Fetching quote data asynchronously.
- Displaying the quote and author.
- Showing a loading state.
- Checking HTTP response errors.
- Validating the returned data.
- Using a timeout to prevent endless loading.
- Displaying a helpful fallback message if the API fails.
Responsive Design
The website was designed to adapt to different screen sizes using:
- CSS Grid and Flexbox.
- Relative units such as %, vw, and rem.
- The clamp() function for fluid typography and spacing.
- Responsive breakpoints for tablets and mobile devices.
- Flexible image sizing.
- Mobile-friendly navigation and form layouts.
The layout was tested at different viewport sizes to reduce horizontal scrolling and maintain readable content.
Accessibility and Performance
Accessibility and performance improvements include:
- Semantic HTML structure.
- Descriptive alt text for images.
- Visible keyboard focus states.
- Clear color contrast.
- Responsive text sizing.
- Lazy loading for images.
- WebP image optimization.
- Organized and reusable CSS.
- Modular JavaScript files.
- Graceful error messages instead of broken interfaces.
Testing
The website was tested using Chrome DevTools and a local development server.

The following areas were checked:
- Navigation links.
- Header and footer consistency.
- Light and dark theme switching.
- Dynamic project card generation.
- Project filtering and sorting.
- Contact form validation.
- API loading and error states.
- Image loading.
- Responsive layouts.
- Mobile and tablet screen sizes.
- Horizontal scrolling.
- Browser console errors.
- Button and interactive element behavior.
AI Usage
AI tools were used as development support during the project for:
- Generating initial code suggestions.
- Improving CSS responsiveness.
- Debugging JavaScript logic.
- Structuring reusable components.
- Reviewing error handling.
- Improving documentation wording.
All generated suggestions were reviewed, adapted, tested, and integrated according to the needs of the project.
Conclusion
This portfolio demonstrates my ability to combine visual design, front-end development, interaction design, 3D modeling, and digital fabrication into one cohesive personal web application.

The modular structure makes the website easy to maintain and expand, allowing me to continue adding new projects and improving the experience in the future.