**[Visit my portfolio](https://tusharmasane.github.io/Portfolio/)** · [View my resume](./resume.pdf) · [Connect on LinkedIn](https://www.linkedin.com/in/tushar-masane/)

I’m an MCA graduate based in Pune, India, with training in high-performance computing and AI at C-DAC ACTS. I build Linux clusters, run parallel workloads, and automate common infrastructure repairs. I’m looking for an entry-level role in HPC-AI or Linux systems engineering.

## Explore the portfolio

Try the terminal on the [home page](https://tusharmasane.github.io/Portfolio/). Type `projects` to see my work, then use ↑ and ↓ to recall previous commands. On mobile, tap a command below the prompt.

| Command | What it shows |
| --- | --- |
| `help` | Available commands |
| `whoami` or `about` | My background and engineering interests |
| `projects` | Project titles and available repository links |
| `skills` | Tools and technologies grouped by topic |
| `experience` | Project experience, certifications, and education |
| `contact` or `github` | Contact details or my GitHub profile |
| `clear` | Clears the terminal output |

The terminal runs entirely in the browser. It reads portfolio content and has no access to a system shell.

## Featured projects

The [project gallery](https://tusharmasane.github.io/Portfolio/#projects) has filters for **HPC**, **Data & AI**, and **Apps**.

| Project | What it does |
| --- | --- |
| [Hybrid Cluster Monitoring & Automated Troubleshooting](https://tusharmasane.github.io/Portfolio/#projects) · Team project | Combines metrics and logs from local and cloud systems. Automates disk cleanup and service recovery, with approval required for higher-risk fixes. |
| [3-Node Virtualized HPC Slurm Cluster](https://github.com/Tusharmasane/3-Node-Virtualized-HPC-Slurm-Cluster) | Uses Slurm to schedule parallel jobs across three Ubuntu nodes with shared NFS storage and MUNGE authentication. |
| [3D Heat Diffusion Solver](https://github.com/Tusharmasane/3D_Heat_Diffusion_Solver) | Splits a 3D grid across MPI processes so each can compute interior temperatures while exchanging boundary data with its neighbors. |
| [Smart Waste Management System](https://github.com/Tusharmasane/Smart_Waste_Management_System) | Maps bin fill levels, flags overflow risks, and forecasts fill levels seven days ahead using a random forest model. |
| [OrderKaro](https://github.com/Tusharmasane/Order_Karo_App) | Lets users browse restaurant menus, manage a cart, and check out in a Flutter app. |
| [ShopCentral](https://github.com/Tusharmasane/ShopCentral---A-Business-Management-System) | Helps shop owners track sales, manage products and customers, and create printable GST invoices. |

## Run locally

The site uses HTML, CSS, and vanilla JavaScript. It loads Tailwind CSS from a CDN, so no package installation or build step is required.

```bash
git clone https://github.com/Tusharmasane/Portfolio.git
cd Portfolio
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [http://127.0.0.1:8000](http://127.0.0.1:8000). Press `Ctrl+C` in the terminal to stop the server.

## Update the site

| File | What to edit |
| --- | --- |
| [index.html](./index.html) | Page content, project cards, inline SVG illustrations, and contact links |
| [style.css](./style.css) | Colors, responsive layouts, animations, and reduced-motion preferences |
| [script.js](./script.js) | Skill groups, terminal commands, project filters, and the canvas background |
| [resume.pdf](./resume.pdf) | Downloadable resume. Keep the filename unchanged when replacing it. |

The terminal reads project titles and links from the gallery. To add a project, copy an existing card in `index.html`, update the title and repository URL, and set `data-category` to `hpc`, `data`, `apps`, or a space-separated combination.

## GitHub Pages

To deploy this layout, select **Settings → Pages → Deploy from a branch**, then choose **main** and **/ (root)**. Keep asset paths relative so the stylesheet, script, and resume load under `/Portfolio/`.
