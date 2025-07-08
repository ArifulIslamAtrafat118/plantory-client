# 🌿 Plantory – A Gardening Tips & Blog Platform

Welcome to **Plantory**, your go-to platform for sharing and exploring gardening knowledge. Whether you're a beginner or an expert, Plantory helps you discover, post, and manage helpful garden tips tailored to Bangladeshi audiences.

🔗 **Live Site**: [https://plantory-96368.web.app](https://plantory-96368.web.app)

---

## 🌟 Features

- 🔐 **User Authentication (Firebase)**  
  Login/Signup using Email & Password

- 🌱 **Browse Garden Tips**  
  Filter by difficulty level (`Easy`, `Medium`, `Hard`), responsive card/table view

- ✍️ **Add Your Own Tips**  
  Authenticated users can post gardening tips with images

- 📝 **My Tips Dashboard**  
  Update, delete, or manage your own posted tips

- ❤️ **Like System with Real-time Count**  
  Like/unlike tips with instant feedback

- 🕵️ **Tip Details View**  
  Full content, author info, and interaction options

- 🌗 **Dark & Light Mode**  
  Seamlessly switch themes

- 📱 **Responsive UI**  
  Optimized for mobile, tablet, and desktop views

- ⚠️ **Custom 404 Error Page**  
  Friendly error page with animation and navigation

---


### 🌿 Trending Tips
A dedicated section on the homepage to showcase the most liked tips.

### 🌼 Community Favorites
Top-rated gardening tips voted by users.

---

## 📸 Screenshots

| Browse Tips | Tip Details | My Tips |
|-------------|-------------|----------|
| ![Browse](https://i.ibb.co/RkdfShZQ/Screenshot-2025-07-09-044959.png) | ![Details](https://i.ibb.co/KxC3S7pr/Screenshot-2025-07-09-050809.png) | ![My Tips](https://i.imgur.com/UpKHf9M.png) |

---

## 🛠️ Tech Stack

**Frontend**:  
React · TailwindCSS · React Router · Firebase Auth · Lottie · Framer Motion

**Backend**:  
Express · MongoDB · REST API

---

## 🔍 Folder Overview
```bash
plantory/
├── .firebase/
├── dist/
├── node_modules/
├── public/
├── src/
│ ├── assets/
│ ├── components/
│ │ ├── Banner.jsx
│ │ ├── FeaturedGarden.jsx
│ │ ├── Footer.jsx
│ │ ├── Header.jsx
│ │ ├── LatestBlogs.jsx
│ │ ├── StatsOverview.jsx
│ │ └── TopTrendingTips.jsx
│ ├── context/
│ │ ├── AuthContext.jsx
│ ├── firebase/
│ │ ├── firebase.js
│ │ └── firebase.init.js
│ ├── layouts/
│ │ └── RootLayout.jsx
│ ├── Pages/
│ │ ├── AuthPage.jsx
│ │ ├── SignIn.jsx
│ │ ├── SignUp.jsx
│ │ ├── BrowseTips/
│ │ │ └── BrowseTips.jsx
│ │ ├── ExploreGarden/
│ │ │ └── ExploreGarden.jsx
│ │ ├── Home/
│ │ │ └── Home.jsx
│ │ ├── MyTips/
│ │ │ └── MyTips.jsx
│ │ ├── ShareAndUpdate/
│ │ │ ├── ShareTip.jsx
│ │ │ ├── ShareTipPage.jsx
│ │ │ └── UpdateTip.jsx
│ │ ├── TipDetails/
│ │ │ ├── TipDetails.jsx
│ │ │ └── ErrorPage.jsx
│ ├── routes/
│ │ ├── AppRoute.jsx
│ │ └── PrivateRoute.jsx
│ ├── utils/
│ │ └── LoadingSpinner.jsx
│ ├── App.css
│ ├── App.jsx
│ ├── index.css
│ └── main.jsx
├── .env
├── .firebase/
├── .gitignore
├── firebase.json
└── README.md
```

## 🙋‍♂️ Author

**Ariful Islam Arafat**  
🌐 [LinkedIn](https://www.linkedin.com/in/ariful-islam-arafat-870617290/)

---

## 💡 Getting Started

Clone the project and install dependencies:

```bash
git clone https://github.com/Programming-Hero-Web-Course4/b11a10-client-side-ArifulIslamAtrafat118.git
cd plantory
npm install
```
Start the development server:

```bash
npm run dev
```
Set up .env file for Firebase and MongoDB configs.

## 📬 Feedback
Have suggestions or want to contribute? Feel free to open issues or pull requests. Your feedback makes this project grow! 🌱