# AI Virtual Try-On

A full-stack web application that lets users virtually try on clothing using AI. Upload a photo (or use the live camera), browse a catalog of 50+ products across Men, Women, and Children categories, and see a realistic AI-generated preview of yourself wearing the outfit.

Built with **React + TypeScript** on the frontend and **FastAPI + Python** on the backend, with AI-powered try-on using the [IDM-VTON](https://huggingface.co/yisol/IDM-VTON) diffusion model hosted on Hugging Face.

---

## Features

### Core
- **AI Virtual Try-On** — Generates realistic images of you wearing selected clothing using a state-of-the-art diffusion model (IDM-VTON via Hugging Face Spaces)
- **Live Camera Capture** — Snap a photo directly from your webcam with front/rear camera support
- **Photo Upload** — Upload any full-body photo from your device
- **Product Catalog** — 50+ curated products with real images across shirts, t-shirts, jackets, pants, dresses, skirts, and more

### Shopping
- **Add to Cart** — Add products to your shopping cart from the catalog or try-on result pages
- **Cart Management** — Update quantities, remove items, view order summary with shipping and tax calculation
- **Checkout** — Full checkout flow with shipping address form and dummy payment gateway
- **Order Confirmation** — Simulated order placement with order number generation

### User Management
- **Email & Password Authentication** — Sign up and log in with email/password
- **Mobile OTP Login** — Log in with phone number and OTP (mocked with code `1234` for testing)
- **User Profile** — View and edit name, email, and phone number
- **Password Change** — Update password from the profile page
- **Dashboard** — View past try-on history and quick actions

### Technical
- **JWT Authentication** — Secure token-based sessions with configurable expiry
- **Responsive Design** — Works on desktop, tablet, and mobile devices
- **Mock Fallback** — If the AI model is unavailable (no HF token or quota exhausted), a side-by-side mock composite is generated instead
- **Production Ready** — Configured for one-click deployment to Render.com with PostgreSQL support

---

## Tech Stack

### Frontend
| Technology | Purpose |
|---|---|
| React 18 | UI framework |
| TypeScript | Type safety |
| Vite 5 | Build tool & dev server |
| Tailwind CSS | Utility-first styling |
| shadcn/ui (Radix UI) | Component library |
| React Router v6 | Client-side routing |
| React Query | Server state management |
| React Hook Form + Zod | Form handling & validation |
| Lucide React | Icons |
| Sonner | Toast notifications |

### Backend
| Technology | Purpose |
|---|---|
| Python 3.11+ | Runtime |
| FastAPI | Web framework |
| SQLAlchemy | ORM |
| SQLite / PostgreSQL | Database (SQLite for dev, PostgreSQL for production) |
| PyJWT | JWT token management |
| bcrypt | Password hashing |
| Pillow | Image processing (mock try-on fallback) |
| gradio_client | Hugging Face Spaces API client (IDM-VTON) |
| Uvicorn | ASGI server |

---

## Project Structure

```
AI-Virtual-Try-On-Look-main/
├── backend/                    # FastAPI backend
│   ├── routes/                 # API route handlers
│   │   ├── auth_routes.py      #   Authentication (signup, login, OTP, profile)
│   │   ├── product_routes.py   #   Product catalog CRUD
│   │   ├── photo_routes.py     #   User photo upload
│   │   ├── tryon_routes.py     #   Virtual try-on processing
│   │   └── cart_routes.py      #   Shopping cart management
│   ├── static/products/        # Product catalog images (seeded from Unsplash)
│   ├── uploads/                # User uploads & AI results (gitignored)
│   │   ├── photos/             #   User-uploaded photos
│   │   └── results/            #   Generated try-on images
│   ├── main.py                 # FastAPI app entry point, CORS, static mounts
│   ├── database.py             # SQLAlchemy engine & session (SQLite/PostgreSQL)
│   ├── models.py               # Database models (User, Product, CartItem, etc.)
│   ├── schemas.py              # Pydantic request/response schemas
│   ├── auth.py                 # JWT token creation & verification
│   ├── tryon_service.py        # AI try-on via HuggingFace + mock fallback
│   ├── seed.py                 # Database seeder (downloads product images)
│   ├── requirements.txt        # Python dependencies
│   └── .env                    # Environment variables (gitignored)
│
├── look-and-try-main/          # React frontend
│   ├── src/
│   │   ├── api/                # API client modules (auth, products, cart, etc.)
│   │   ├── components/         # Reusable components (AppHeader, shadcn/ui)
│   │   ├── contexts/           # React context (AuthContext)
│   │   ├── pages/              # Page components
│   │   │   ├── Index.tsx       #   Landing page
│   │   │   ├── Auth.tsx        #   Login / Signup / OTP
│   │   │   ├── Dashboard.tsx   #   User dashboard with try-on history
│   │   │   ├── TryOn.tsx       #   Photo upload + camera + category selection
│   │   │   ├── ProductCatalog.tsx  # Product browsing & try-on trigger
│   │   │   ├── TryOnResult.tsx #   AI try-on result display
│   │   │   ├── Cart.tsx        #   Shopping cart
│   │   │   ├── Checkout.tsx    #   Checkout + dummy payment
│   │   │   └── Profile.tsx     #   User profile management
│   │   ├── index.css           # Global styles & design system
│   │   └── App.tsx             # Router & protected routes
│   ├── package.json
│   └── vite.config.ts          # Vite config with API proxy for dev
│
├── build.sh                    # Production build script (frontend + backend)
├── render.yaml                 # Render.com deployment config
├── start-backend.bat           # Windows: launch backend server
├── start-frontend.bat          # Windows: launch frontend dev server
├── .gitignore
└── README.md
```

---

## Getting Started

### Prerequisites

- **Python 3.11+** — [Download](https://www.python.org/downloads/)
- **Node.js 18+** — [Download](https://nodejs.org/)
- **Git** — [Download](https://git-scm.com/)

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/ai-virtual-tryon.git
cd ai-virtual-tryon
```

### 2. Set Up the Backend

```bash
cd backend

# Create virtual environment
python -m venv venv

# Activate it
# Windows:
venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt
```

Create a `.env` file in the `backend/` directory:

```env
JWT_SECRET=your-secret-key-here
JWT_ALGORITHM=HS256
JWT_EXPIRY_HOURS=24

# Optional: Hugging Face token for AI try-on
# Get one at: https://huggingface.co/settings/tokens
# Leave empty to use the mock fallback
HF_TOKEN=
```

Seed the database with product catalog:

```bash
python seed.py
```

Start the backend server:

```bash
uvicorn main:app --host 0.0.0.0 --port 8000 --reload
```

### 3. Set Up the Frontend

Open a new terminal:

```bash
cd look-and-try-main
npm install
npm run dev
```

### 4. Open the App

Visit **http://localhost:8080** in your browser.

### Quick Start (Windows)

Alternatively, after initial setup, just double-click these batch files in the project root:

1. `start-backend.bat` — Starts the backend on port 8000
2. `start-frontend.bat` — Starts the frontend on port 8080

---

## AI Try-On: How It Works

1. **User uploads a photo** (or captures one via webcam)
2. **User selects a clothing item** from the catalog
3. **Backend sends both images** to the IDM-VTON model on Hugging Face Spaces
4. **The diffusion model generates** a realistic composite of the user wearing the garment
5. **Result is displayed** and the user can add the item to cart

### Model Details

- **Model**: [IDM-VTON](https://huggingface.co/yisol/IDM-VTON) (Image-based Virtual Try-On)
- **Hosted on**: Hugging Face Spaces (via `gradio_client`)
- **Free tier limit**: ~3.5 minutes of GPU time per day (~5-10 try-ons)
- **Fallback**: If the AI model is unavailable, a side-by-side mock composite is generated using Pillow

---

## API Reference

All API endpoints are prefixed with `/api`.

### Authentication
| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/signup` | Create a new account |
| POST | `/api/auth/login` | Login with email & password |
| POST | `/api/auth/send-otp` | Send OTP to mobile number |
| POST | `/api/auth/verify-otp` | Verify OTP and login |
| GET | `/api/auth/me` | Get current user profile |
| PUT | `/api/auth/profile` | Update user profile |
| PUT | `/api/auth/change-password` | Change password |

### Products
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/products` | List all products (filter by `category`, sort by `sort`) |
| GET | `/api/products/{id}` | Get single product |

### Photos
| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/photos/upload` | Upload a user photo |

### Try-On
| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/tryon` | Create a virtual try-on |
| GET | `/api/tryon/history` | Get user's try-on history |

### Cart
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/cart` | Get user's cart |
| POST | `/api/cart` | Add item to cart |
| DELETE | `/api/cart/{id}` | Remove item from cart |
| PUT | `/api/cart/{id}/quantity` | Update item quantity |

---

## Deployment

The app is configured for free deployment using **Render.com** (hosting) + **Neon** (PostgreSQL).

### Architecture

```
Browser  -->  Render.com (FastAPI serves everything)  -->  Neon PostgreSQL
                                                      -->  HuggingFace (AI)
```

### Steps

1. **Push to GitHub** — Create a repo and push this project

2. **Create a Neon database** — Sign up at [neon.tech](https://neon.tech) (free), create a project, and copy the connection string

3. **Deploy on Render** — Sign up at [render.com](https://render.com) (free), create a Web Service from your GitHub repo. Render auto-detects the `render.yaml` config.

4. **Set environment variables** on Render:
   - `DATABASE_URL` — Neon PostgreSQL connection string
   - `HF_TOKEN` — Hugging Face token (optional)

5. **Deploy** — Render builds the frontend, installs backend deps, seeds the database, and starts the server.

### Free Tier Limitations

- ~30 second cold start after 15 minutes of inactivity
- User-uploaded photos are lost on redeployment (product images persist)
- HuggingFace free GPU quota: ~5-10 AI try-ons per day

---

## Environment Variables

| Variable | Required | Default | Description |
|---|---|---|---|
| `JWT_SECRET` | Yes | — | Secret key for signing JWT tokens |
| `JWT_ALGORITHM` | No | `HS256` | JWT signing algorithm |
| `JWT_EXPIRY_HOURS` | No | `24` | Token expiry in hours |
| `DATABASE_URL` | No | `sqlite:///./users.db` | Database connection string |
| `HF_TOKEN` | No | — | Hugging Face API token for AI try-on |
| `CORS_ORIGINS` | No | `http://localhost:8080,...` | Comma-separated allowed origins |

---

## Screenshots

### Landing Page
Modern landing page with animated hero section, "How It Works" steps, feature grid, and category browsing.

### Virtual Try-On
Upload a photo or use the live camera, select a clothing category, browse the catalog, and generate an AI-powered try-on preview.

### Shopping Cart & Checkout
Full e-commerce flow with cart management, order summary, shipping address form, and simulated payment gateway.

---

## License

This project is for educational and demonstration purposes.

---

## Acknowledgements

- [IDM-VTON](https://huggingface.co/yisol/IDM-VTON) — AI virtual try-on diffusion model
- [shadcn/ui](https://ui.shadcn.com/) — Beautiful component library
- [Unsplash](https://unsplash.com/) — Product catalog images
- [Hugging Face](https://huggingface.co/) — Model hosting
