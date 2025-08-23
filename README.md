# Online Library (React + Vite)

Deployed on GitHub Pages with correct SPA routing .

## Github links
## Repo link: https://github.com/Aditya-MC/online_library_system
## Live Server Link:  https://aditya-mc.github.io/online_library_system/

## Features (per assignment)
- **Home**: Welcome message, categories list, popular books, Navbar (Home, Browse Books, Add Book)
- **Browse Books**: Dynamic route `/books/:category`, search by title/author, book list with "View Details"
- **Book Details**: Dynamic route `/book/:id`, shows title/author/description/rating, back to Browse
- **Add Book**: Form with validation; uses **Redux Toolkit** to add book; redirects to `/books/:category` after submit
- **404 Page**: Friendly page with link back to Home
- **Redux**: Manages central book list state

## Scripts
```bash
npm install
npm run dev       # local development
npm run build     # build to dist/
npm run deploy    # builds & publishes to gh-pages branch


---

## 🛠️ Tech Stack

- **Frontend:** React + Vite
- **Routing:** React Router v6
- **State Management:** Redux Toolkit
- **Styling:** Pure CSS
- **Deployment:** GitHub Pages

---

### 1️⃣ Clone the Repository
```bash
git clone https://github.com/Aditya-MC/online_library.git
cd online_library

2️⃣ Install Dependencies
npm install

3️⃣ Start Development Server
npm run dev

🚀 Deployment (GitHub Pages)

We use gh-pages for deployment.

1️⃣ Build the Project
npm run build

2️⃣ Deploy to GitHub Pages
npm run deploy

👨‍💻 Author

Aditya MC
B.Tech CSE | Front-End Developer