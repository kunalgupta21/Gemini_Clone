# 🌟 Gemini Clone

A pixel-perfect, fully functional clone of Google's Gemini AI chat interface — built with **React**, **Tailwind CSS**, and the **Google Gemini API**.

![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38BDF8?style=flat-square&logo=tailwindcss)
![Vite](https://img.shields.io/badge/Vite-Latest-646CFF?style=flat-square&logo=vite)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

---

## ✨ Features

- 💬 **Real-time AI responses** powered by the Google Gemini API
- 🎨 **Light theme UI** matching Google Gemini's clean design language
- 📂 **Collapsible sidebar** with full-height layout like the original Gemini
- 🕘 **Conversation history** — reload previous prompts from the sidebar
- ✍️ **Typing animation** for streamed AI responses
- 📱 **Responsive layout** — adapts across screen sizes
- ⌨️ **Enter key support** for sending messages
- 🔄 **New Chat** button to reset conversations

---

## 🖥️ Demo

> Live demo coming soon — or clone and run it locally in under 2 minutes!

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React 18 | UI framework |
| Tailwind CSS v4 | Styling |
| Vite | Build tool & dev server |
| Google Gemini API | AI responses |
| Context API | Global state management |

---

## 📁 Project Structure

```
gemini-clone/
├── public/
├── src/
│   ├── assets/
│   │   └── assets/
│   │       └── assets.js        # Icons & images
│   ├── components/
│   │   ├── main/
│   │   │   └── Main.jsx         # Chat area + input bar
│   │   └── sideBar/
│   │       └── SideBar.jsx      # Collapsible sidebar
│   ├── context/
│   │   └── Context.jsx          # Global state & Gemini API calls
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── .env
├── index.html
├── package.json
└── vite.config.js
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js `v18+`
- A [Google Gemini API key](https://makersuite.google.com/app/apikey)

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/kunalgupta21/gemini-clone.git
   cd gemini-clone
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Set up your environment variable**

   Create a `.env` file in the root directory:

   ```env
   VITE_GEMINI_API_KEY=your_api_key_here
   ```

4. **Start the development server**

   ```bash
   npm run dev
   ```

5. Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 🔑 API Setup

1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click **"Create API Key"**
4. Copy the key and paste it in your `.env` file as shown above

> ⚠️ Never commit your `.env` file to version control. It's already in `.gitignore` by default with Vite.

---

## 📸 Screenshots

| Home Screen | Chat View |
|---|---|
| ![Home](https://via.placeholder.com/400x250?text=Home+Screen) | ![Chat](https://via.placeholder.com/400x250?text=Chat+View) |

> Replace placeholders with actual screenshots once the app is running.

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

1. Fork the project
2. Create your feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

---

## 👨‍💻 Author

**Kunal Gupta**

- GitHub: [@kunalgupta21](https://github.com/kunalgupta21)

---

> ⭐ If you found this project helpful, please consider giving it a star on GitHub!
