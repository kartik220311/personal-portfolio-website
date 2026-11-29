# Personal Portfolio Website

A responsive personal website that introduces me and showcases my skills, education, achievements, and projects. Built with plain HTML, CSS, and JavaScript as a beginner-level project.


## Objective

Create a personal website that introduces the student and showcases their skills.

## Features

- **Home section**: a short introduction and call to action
- **About Me section**: background, interests, and goals
- **Skills**: technical and soft skills
- **Education**: academic background
- **Achievements**: awards, certifications, and milestones
- **Projects**: featured work with short descriptions and links
- **Contact form**: includes basic JavaScript validation (required fields, valid email format)
- **Smooth navigation** between sections
- **Responsive layout** for desktop, tablet, and mobile

## Technologies Used

| Technology | Purpose |
|------------|---------|
| HTML5 | Page structure and semantic content |
| CSS3 | Styling, layout (Flexbox/Grid), responsiveness |
| JavaScript | Navigation behavior and contact form validation |
| GitHub Pages | Hosting the static site |

## Project Structure

```
personal-portfolio-website/
├── index.html        # Main page (Home, About, Skills, Education, Achievements, Projects, Contact)
├── css/
│   └── style.css     # Styles
├── js/
│   └── script.js     # Navigation and form validation
├── images/           # Photos, project screenshots, icons
└── README.md
```

## Getting Started

### Run locally

1. Clone the repository:
   ```bash
   git clone https://github.com/<your-username>/personal-portfolio-website.git
   ```
2. Move into the project folder:
   ```bash
   cd personal-portfolio-website
   ```
3. Open `index.html` in your browser (or use a tool like the VS Code *Live Server* extension).

No build step or dependencies are required.

### Deploy with GitHub Pages

1. Push the project to your GitHub repository.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, set the source to **Deploy from a branch**.
4. Choose the `main` branch and the `/ (root)` folder, then click **Save**.
5. After a minute or two, your site will be live at `https://<your-username>.github.io/personal-portfolio-website/`.

## Contact Form Validation

The contact form uses JavaScript to check input before submission:

- Name, email, and message fields must not be empty
- Email must be in a valid format
- Clear error messages are shown next to invalid fields

## Learning Outcomes

- Structuring a web page with semantic HTML
- Building page navigation
- Styling and layout with CSS
- Validating forms with JavaScript
- Hosting a static website

## Future Improvements

- Add a dark/light theme toggle
- Connect the contact form to a backend or form service
- Add animations and transitions
- Improve accessibility and SEO

## Author

**Your Name**
- GitHub: [@kartik220311](https://github.com/kartik220311)
- Email: Ktk42451@gmail.com
## License

This project is open source and available under the [MIT License](LICENSE).
