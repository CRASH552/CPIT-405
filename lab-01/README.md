# CPIT-405 Lab 1: Setting up your web development environment

## Files
- `index.html` — Starter HTML page containing `<h1>Your Name</h1>` (replace `Your Name` with your actual name).

## Submission Checklist (Screenshots Required)
1. **VS Code + Live Server**:
   - Open `index.html` in VS Code, right-click -> **Open with Live Server** (serves on `http://127.0.0.1:5500`), and take a screenshot.
2. **GitHub Pages**:
   - Create a GitHub repository named `cpit-405-lab-1`.
   - Push `index.html` to the repository, enable **Settings -> Pages** (`main` branch, root `/`), visit the live URL, and take a screenshot.
3. **ngrok**:
   - Configure your token: `ngrok config add-authtoken YOUR_TOKEN_HERE`
   - Run `ngrok http 5500` while Live Server is running, open the public ngrok URL on your phone, and take a screenshot.
4. **Postman**:
   - Send a `GET` request to `http://httpbin.org/get` and a `POST` request to `http://httpbin.org/post`, and take a screenshot.
