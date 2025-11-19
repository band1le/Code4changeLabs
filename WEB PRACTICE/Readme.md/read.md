# Code4ChangeLab Website

## Project Overview
**Code4ChangeLab** is a non-profit initiative that empowers first-year university students and beginners with free coding education, mentorship, and career support. The website provides information about the organization, its services, and allows users to get in touch via **Contact** and **Enquiry** forms. It also integrates interactive features like accordions, modals, and a Leaflet map to enhance user experience.

---

## Table of Contents
- [Features](#features)
- [Technologies Used](#technologies-used)
- [File Structure](#file-structure)
- [Setup Instructions](#setup-instructions)
- [Forms & Validation](#forms--validation)
- [Interactive Components](#interactive-components)
- [Styles & Design](#styles--design)
- [Utilities](#utilities)
- [Map Integration](#map-integration)
- [Responsive Design](#responsive-design)
- [License](#license)

---

## Features
- Dark-themed, modern, and responsive website.
- Navigation bar with multiple pages: Home, About, Services, Enquiry, Contact.
- Interactive forms (Contact and Enquiry) with real-time validation.
- Success feedback messages after form submission.
- Accordion components for FAQs or structured content.
- Modal pop-ups for additional information or dialogs.
- Leaflet map integration with interactive marker and Google Maps directions.
- Utility functions for phone formatting, local storage, and notifications.
- Smooth scrolling for anchor links.
- Social media links with hover effects and accessibility considerations.

---

## Technologies Used
- **HTML5** – Semantic markup for all pages.
- **CSS3** – Dark theme styling, responsive design, animations.
- **JavaScript (ES6+)** – Form validation, interactive components, utilities.
- **Leaflet.js** – Interactive map on the About page.
- **Formspree (or backend integration)** – Handles form submissions.

---

## File Structure
project-root/
│
├─ index.html
├─ about.html
├─ services.html
├─ enquiry.html
├─ contact.html
│
├─ CSS/
│ └─ style.css
│
├─ Javascript/
│ ├─ main.js
│ ├─ utils.js
│ ├─ form-validation.js
│ ├─ interactive.js
│ └─ map.js
│
├─ Images/
│ ├─ logo.png
│ ├─ main image.jpg
│ ├─ facebook social icon.png
│ ├─ linkedin social icon.png
│ ├─ twitter-icon.png
│ └─ whatsapp-social-icon.png
│
└─ README.md
## Setup Instructions
1. **Clone the repository:**
   ```bash
   git clone https://github.com/yourusername/code4changelab.git
Navigate to the project folder:

bash
Copy code
cd code4changelab
Open the website:

Simply open index.html in your browser.

For full form functionality, use a local server (e.g., VS Code Live Server) because some browsers block POST requests from local files.

Form configuration:

Contact and Enquiry forms are set up for Formspree by default.

Replace the action attribute in <form> with your Formspree endpoint or your PHP backend URL.

Forms & Validation
Uses form-validation.js for:

Required field checks

Email format validation

Message minimum length

Phone number formatting

Real-time validation and error messages.

Displays a success message after submission.

Interactive Components
Accordion: For FAQ or content sections.

Modal: Custom pop-ups triggered by buttons or links.

Smooth scrolling: For anchor navigation links.

Map Integration
About page contains a Leaflet.js map showing Code4ChangeLab’s location in Durban.

Click marker to open Google Maps directions.

Styles & Design
Dark-themed, modern UI with focus on accessibility.

Smooth transitions for buttons, links, and images.

Consistent layout across pages with reusable header, footer, and buttons.

Responsive Design
Fully responsive for:

Desktops

Tablets

Mobile devices

Flexible navigation, images, forms, and footer layout.

Screenshots
Replace with actual screenshots of your pages

Homepage:

Contact Form:

Enquiry Form:

Services Page:

License
This project is licensed under the MIT License. See the LICENSE file for details.

yaml
This **README.md** is fully professional and ready for GitHub.  

If you want, I can also **add a "Live Demo" section with badges and example links** to make it even more polished for visitors.

---

This version is **GitHub-ready**:
- Setup instructions are clear.
- Screenshots placeholders included.
- Form instructions for Formspree.
- Clean structure, headers, and markdown formatting.

---
