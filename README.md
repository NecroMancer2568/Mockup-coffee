# Mockup Caffe ☕️

Welcome to **Mockup Caffe**, a premium, cinematic web-app built for a high-end coffee shop experience. The application acts as a digital storefront empowering users to browse artisanal coffee menus, secure table bookings, order roasts for pickup, swap community recommendations, and contact corporate headquarters.

It also features a comprehensive **dual-role authentication layer**, serving distinct frontend dashboard experiences depending on whether a user registers as a standard **Customer** or an **Admin**.

## ✨ Key Features

- **Cinematic Scroll Sequences:** The hero landing page utilizes native Framer Motion transforms and additive alpha-composite blending to bind a sequence of high-res image frames accurately to a user's scrolling velocity. This produces a perfectly fluid 60FPS video-like scrubbing intro without any browser lag!
- **Dual Role System:** Register a standalone user and dynamically choose the role of Customer or Administrator natively in the app.
- **Admin Dashboard & Queueing:** Securely log in as an Admin to manage an optimistic UI queue of incoming customer orders, updating their statuses globally (Pending → Processing → Ready) with instant visual feedback. 
- **Customer Profiles:** Users maintain dedicated profile terminals to review customized localized data alongside live-listening states tracking their specific orders locally.
- **Rich Interactive Design:** Designed exclusively leveraging modern Tailwind CSS utility practices featuring responsive micro-animations, glassmorphism layers, deep drop shadows, and abstract blob overlays dynamically wrapped within Next.js.

## 🛠 Tech Stack

* **Core:** Next.js (App Router), React
* **Language:** TypeScript
* **Styling:** Tailwind CSS 
* **Animations:** Framer Motion (`useScroll`, `useTransform`)
* **Assets/Icons:** Lucide React

## 🚀 Running Locally

To run the application natively in your environment:

1. Clone or download the repository to your machine.
2. Install the necessary Node packages:
   ```bash
   npm install
   ```
3. Start the continuous development server natively:
   ```bash
   npm run dev
   ```
4. Check out the application running flawlessly on your browser by visiting: **`http://localhost:3000`**

---
*Built with ❤️ utilizing Advanced React Architectures.*
