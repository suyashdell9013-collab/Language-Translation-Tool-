# Babel Desk: Language Translator

<p align="center">
  <img src="https://img.shields.io/badge/CODEALPHA-AI%20INTERNSHIP-7C4DFF?style=for-the-badge" alt="CodeAlpha AI Internship">
  <img src="https://img.shields.io/badge/FRONTEND-HTML%20%7C%20CSS%20%7C%20JAVASCRIPT-1A2238?style=for-the-badge" alt="HTML CSS JavaScript">
  <img src="https://img.shields.io/badge/STATUS-READY%20TO%20DEPLOY-3DE0C0?style=for-the-badge" alt="Status">
</p>

<p align="center">
A responsive web-based language translator built for the <b>CodeAlpha Artificial Intelligence Internship</b>. It translates between 20 languages, detects the source language automatically, and supports voice input and speech output, all without a backend.
</p>

---

## ✨ Features

| Feature | Description |
|---|---|
| 🌍 20 Languages | Includes Hindi, Bengali, Tamil, Telugu, Marathi, Urdu, Spanish, French, Japanese and Arabic. |
| 🔎 Auto Detection | Detects the language you typed and shows what it found. |
| ⚡ Live Translation | Translates as you type after a short pause. |
| 🔁 One-Click Swap | Swaps source and target languages and text. |
| 🎤 Voice Input | Speak your text using the Web Speech API. |
| 🔊 Text-to-Speech | Listen to the original text or the translation. |
| 📋 Copy to Clipboard | Copy the translated text in one click. |
| 🕘 Translation History | Saves recent translations in the browser using localStorage. |
| 🌙 Responsive Dark Theme | Comfortable on desktop and mobile screens. |

## 🛠️ Technologies Used

- HTML5
- CSS3
- Vanilla JavaScript
- MyMemory Translation API
- Web Speech API (speech recognition and synthesis)

## 🧩 Concepts Used

- **REST API calls:** `fetch` with async/await and error handling.
- **Language detection:** automatic source detection through the API.
- **Debouncing:** waits for the user to stop typing before sending a request.
- **Browser APIs:** Web Speech API, Clipboard API and localStorage.
- **Responsive design:** CSS grid and media queries.

## 📁 Project Structure

```
translator/
├── index.html
├── style.css
└── script.js
```

## 🚀 Run Locally

1. Clone the repository:

   ```bash
   git clone <YOUR_REPOSITORY_URL>
   ```

2. Open the project folder in VS Code.
3. Right-click `index.html` and choose **Open with Live Server**.

## 🌐 Deploy Online

- **GitHub Pages:** Push the project to GitHub, then enable Pages from the repository settings.
- **Vercel:** Import the repository into Vercel and deploy it as a static site.

## 🔗 Live Demo

| Resource | Link |
|---|---|
| GitHub Repository | `<Add Link>` |
| Live Demo | `<Add Link>` |

## ⚠️ Notes

- The free MyMemory API allows 500 characters per request and has a daily limit.
- Voice features work best in Chrome and Edge.
- An internet connection is required to translate.

## 🔮 Future Improvements

- Offline translation support
- Favourite translations
- Light theme toggle
- More languages

## 🎓 Learning Outcomes

Building this project strengthened practical understanding of:

- Structuring a responsive frontend project
- Consuming a public REST API
- Using browser speech and clipboard APIs
- Persisting data with localStorage
- Preparing a project for GitHub and deployment platforms

## 👤 Author

Developed by **Suyash Sharma**

## 📄 License

This project is licensed under the [MIT License](LICENSE).

