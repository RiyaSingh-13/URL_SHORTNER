# URL Shortener Project

This is a Node.js URL shortener web app using Express, MongoDB, EJS, and Tailwind CSS.

## Setup
1. Install dependencies:
   npm install
2. Build Tailwind CSS:
   npx tailwindcss -i ./public/input.css -o ./public/output.css --watch
3. Start the server:
   node server.js

## Features
- Shorten long URLs
- Copy shortened URL to clipboard
- Responsive UI with Tailwind CSS

## Folder Structure
- server.js: Main server file
- views/: EJS templates
- public/: Tailwind CSS files
- controllers/: Route logic

## Note
- Do not commit node_modules or output.css (add to .gitignore)
