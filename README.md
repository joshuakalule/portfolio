# Joshua Kalule Portfolio

Welcome to my personal portfolio website. This site showcases my projects, skills, and experiences.

## Sections

- **About Me**: A brief introduction about myself.
- **Projects**: A showcase of my work and projects.
- **Skills**: A list of my technical skills and proficiencies.
- **Contact**: Information on how to get in touch with me.

## Technologies Used

- HTML
- CSS
- JavaScript
- Bootstrap 5
- Pexels
- Pixabay

## Updating the projects

The project cards in the Work section are written into `index.html` from `content/json/work.json`.
After editing `work.json` or `content/html/work-card.html`, run:

```
python3 scripts/build_work.py
```

then commit `index.html` together with your change. `python3 scripts/build_work.py --check` reports whether `index.html` is out of date.

## License

This project is licensed under the MIT License.

## Contact

Feel free to reach out via [kaljoshkalule@gmail.com](mailto:kaljoshkalule@gmail.com).
