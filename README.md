Here's a possible `README.md` for your project:

---

# Landing-M3: Interactive Features

This project enhances a webpage with several interactive features using pure JavaScript (vanilla JS). The goal is to create a dynamic, responsive webpage that improves user experience by adding functionality beyond static content and styles.

## Learning Objectives
- JavaScript fundamentals
- BOM (Browser Object Model) manipulations
- DOM (Document Object Model) manipulations
- localStorage usage

## Project Overview
In this project, we will add interactive features to the Main and Projects pages, making them fully functional. The following features will be implemented:

1. **Burger Menu**
2. **Scroll to Top Button**
3. **Slider**
4. **Accordion for FAQ**
5. **Saved Theme**
6. **Random "Projects" Block**
7. **Filter for Projects**

## Features

### 1. Burger Menu (Mobile-Responsive)
- The burger menu will appear for screens of 599px width or less.
- The menu toggles visibility when clicked.
- Smooth transitions are applied to the menu's appearance and disappearance.
- The menu closes when a link is clicked, or when the screen width changes.

### 2. "Scroll to Top" Button
- The "Scroll to Top" button becomes visible when the user scrolls 300px from the top of the page.
- When clicked, it smoothly scrolls the page back to the top.

### 3. Slider
- The slider will showcase content with navigation controls (navigation dots).
- The slider automatically switches to the next slide every 3 seconds.
- Interaction with the slider pauses automatic switching (hover or touch interaction).
- Once the user finishes interacting with the slider, it resumes its automatic operation.

### 4. Random "Projects" Block
- The "Projects" section will display 3 projects randomly each time the page is loaded or refreshed.
- Projects data is fetched from the `projects.json` file.

### 5. Project Card Duration
- Each project card displays the project duration in a user-friendly format:
  - Days: if the project lasted less than a week but more than one day.
  - Weeks: if the project lasted more than a week but less than a month.
  - Months: if the project lasted more than a month.

### 6. Filter for Projects
- A filter allows users to dynamically update displayed projects.
  - **All**: Displays all projects.
  - **Websites**: Displays only projects with the "Website" tag.
  - **Applications**: Displays only projects with the "Application" tag.
- The filter uses the data from `projects.json`.

### 7. Accordion for FAQ
- The FAQ section is enhanced with an accordion component, where each item expands or collapses when clicked.

### 8. Saved Theme
- The user's theme preference (dark or light mode) is saved in `localStorage`.
- The selected theme will automatically be applied when the user revisits the website.

## Requirements
- The project must be built using **vanilla HTML**, **CSS**, and **JavaScript**.
- The code must run without errors in a modern browser.
- The website must pass the W3C HTML & CSS validator.
- The design must be pixel-perfect and responsive.

## Setup & Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/landing-m3.git
   ```
2. Navigate to the project folder:
   ```bash
   cd landing-m3
   ```
3. Open `index.html` in your browser to see the project in action.


