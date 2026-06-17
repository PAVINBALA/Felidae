---

<div align="center">

![Felidae Banner](https://img.shields.io/badge/Felidae-Premium%20Adoption%20Platform-FF6B6B?style=for-the-badge&logo=codeigniter&logoColor=white)

[![Next.js](https://img.shields.io/badge/Next.js-14-000000?style=flat-square&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react)](https://react.dev/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind-CSS-06B6D4?style=flat-square&logo=tailwindcss)](https://tailwindcss.com/)
[![Supabase](https://img.shields.io/badge/Supabase-Database-3ECF8E?style=flat-square&logo=supabase)](https://supabase.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-UI-0055FF?style=flat-square&logo=framer)](https://www.framer.com/motion/)

**A premium, high-performance web platform revolutionizing the feline adoption experience.**

[Features](#features) ·
[Tech Stack](#tech-stack) ·
[Getting Started](#getting-started) ·
[Project Structure](#project-structure) ·
[Security](#security-features)

</div>

---

Felidae is a full‑stack, elegantly designed platform built to connect loving homes with cats in need while providing a robust administrative system for shelter operators.

Unlike standard adoption sites, Felidae focuses on:

- ✨ **Immersive Experience** — smooth scrolling, micro-interactions, and premium UI
- 🛡️ **Enterprise Security** — rate-limiting, strict CSP, and sanitized actions
- 📊 **Smart Administration** — interactive analytics and real-time application processing
- 💌 **Automated Workflows** — email updates to applicants at every stage

---

### For Adopters
- 🐱 **Browse Felines** — Discover available cats with high-quality galleries
- 📝 **Apply Seamlessly** — Submit adoption applications with an intuitive form
- 💖 **Support the Cause** — Premium donation portal
- 📖 **Happy Tails** — Read success stories from previous adoptions
- 🧠 **Interactive Quiz** — Take a matching quiz to find the perfect feline companion

### For Administrators
- 🔐 **Secure Portal** — Supabase authenticated admin login
- 📊 **Analytics Dashboard** — Data visualization for adoption metrics (Recharts)
- 📋 **Application Management** — Review, approve, or reject adoption requests
- ✉️ **Automated Emails** — One-click status updates sent to applicants via Resend

---

| Layer | Technology |
|-----|-----------|
| **Frontend** | Next.js 14 (App Router), React 18, Tailwind CSS |
| **Animations** | Framer Motion, GSAP, Lenis (Smooth Scrolling) |
| **Backend** | Next.js Server Actions & API Routes |
| **Database** | Supabase (PostgreSQL) |
| **Auth** | Supabase Auth (OAuth & Email) |
| **Emails** | Resend API |
| **Charts** | Recharts |

---

### Prerequisites
- Node.js `v18+`
- npm `v9+`
- Supabase account & project
- Resend API key

---

### 1. Clone the Repository
```bash
git clone https://github.com/PAVINBALA/Felidae.git
cd Felidae
```

---

### 2. Install Dependencies
```bash
cd frontend
npm install
```

---

### 3. Environment Variables
Create a `.env.local` file in the `frontend` directory:

```bash
cp .env.example .env.local
```

**Configure `frontend/.env.local`**
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

RESEND_API_KEY=your_resend_api_key
```

---

### 4. Setup Database
Run the necessary migrations or schema setups in your Supabase SQL Editor to create tables for `cats`, `applications`, `users`, and `donations`. 
*Note: Ensure Row Level Security (RLS) policies are correctly configured.*

---

### 5. Start Development Server
```bash
npm run dev
```

The application will run at `http://localhost:3000`.

---

# 📁 Project Structure
```plaintext
Felidae/
├── frontend/
│   ├── src/
│   │   ├── app/           # Next.js App Router pages & API routes
│   │   ├── components/    # Reusable UI & Animated components
│   │   ├── lib/           # Utility functions & Supabase clients
│   │   └── middleware.ts  # Route protection & security headers
│   ├── public/            # Static assets
│   ├── package.json
│   └── tailwind.config.ts
│
├── backend/               # Server-side scripts & utilities
│   ├── src/
│   └── package.json
│
└── .gitignore
└── README.md
```

---

# 🛡️ Security Features
- **Strict Content Security Policy (CSP):** Prevents XSS attacks.
- **Rate Limiting Middleware:** Defends against brute-force login attempts and API abuse.
- **Sanitized Server Actions:** Prevents data leakage through generic error handling.
- **Row Level Security (RLS):** Secures direct database access in Supabase.

---

# 🚀 Future Enhancements
- [ ] Mobile App adaptation
- [ ] Real-time chat with shelter staff
- [ ] Integration with veterinary records API
- [ ] E-commerce shop for cat supplies

---

# 🤝 Contributing
1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature`
3. Commit changes: `git commit -m "feat: add amazing feature"`
4. Push and open a Pull Request

---

# 👤 Author
**Pavin Bala**
Built with ❤️ for feline friends.

---

# 📄 License
MIT License
