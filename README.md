# R. Ramana — Portfolio Website

A modern, responsive academic and technical portfolio website for **R. Ramana**, Computer Engineering Lecturer and IT Professional.

Built with **zero npm/build dependencies** (HTML5, Tailwind CSS CDN, Lucide Icons CDN, and Vanilla JavaScript) so it runs immediately and can be published anywhere in seconds.

## Run Locally (No `npm install` Needed)

### Option 1: Using Python (Built-in)
```powershell
python -m http.server 8000
```
Then open `http://localhost:8000` in your browser.

### Option 2: Direct Browser / VS Code Live Server
- Double-click `index.html` to open it directly in your browser, **or**
- Right-click `index.html` in VS Code and choose **Open with Live Server**.

## Easy Publishing Options

Because there is no build step, you can publish this folder directly:

1. **Netlify Drop**: Drag and drop the `porfolio` folder onto [app.netlify.com/drop](https://app.netlify.com/drop).
2. **GitHub Pages**: Push this repository to GitHub and enable **Settings → Pages → Deploy from branch (`main` / root)**.
3. **Vercel / Cloudflare Pages**: Connect the repository with **no build command** and output directory `.` (root).

*(Note: The React + Vite source files are also preserved in `src/` if you ever want to switch to a bundled build later.)*
