# 📱 WhatsApp Clone (Frontend) - Modern Design Edition

A premium, high-fidelity WhatsApp Clone built with **React 19**, **Vite**, and **Tailwind CSS v4**. This project replicates the *latest* WhatsApp Desktop UI with full functional support for Chats, Status updates, and Call logs.

---

## 🌟 Key Features

-   **Two-Tier Modern Navigation**: Includes the official narrow navigation bar (SideNav) and a dynamic list sidebar for switching between views.
-   **Full Chat Functionality**:
    *   Sending/Receiving real-time messages.
    *   Dynamic chat list sorting (most recent message first).
    *   Unread markers that reset when a chat is opened.
    *   Accurate message bubble shapes with tails.
    *   Status ticks (Sent, Delivered, Read).
-   **Status View**: Circular profile rings indicating unviewed status updates.
-   **Calls History**: Log of audio/video calls with missed/incoming status indicators.
-   **Search & Filters**: Real-time filtering for contacts, status updates, and call history.
-   **Mobile Responsive**: Completely fluid layout with specialized mobile transitions and "Back" navigation.
-   **Modern Dark/Light Colors**: Uses the most recent WhatsApp Web color palette for an authentic feel.

---

## 🛠️ Tech Stack

-   **Frontend Library**: [React 19](https://react.dev/)
-   **Build Tool**: [Vite 8](https://vitejs.dev/)
-   **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) (State-of-the-art utility-first CSS)
-   **Icons**: [Lucide React](https://lucide.dev/) (For high-quality, lightweight icons)
-   **Typography**: Segoe UI / San Francisco (System native fonts)

---

## 📂 Project Structure

```bash
/src
  ├── assets/         # Project images and icons
  ├── components/     # Reusable UI components
  │   ├── SideNav.jsx        # Navigation bar (narrow left bar)
  │   ├── ChatList.jsx       # List of active conversations
  │   ├── ChatHeader.jsx     # Active chat metadata & actions
  │   ├── MessageArea.jsx    # Chat bubble container
  │   ├── MessageBubble.jsx  # Individual message design
  │   ├── ChatInput.jsx      # Message composer and attachments
  │   └── EmptyState.jsx     # Landing screen (Desktop view)
  ├── data/           # Mock data for demonstration
  │   └── dummyData.js      # Central state for chats, status & calls
  ├── App.jsx         # Main application layout and state management
  ├── index.css       # Global styles and Tailwind v4 theme config
  └── main.jsx        # App entry point
```

---

## 🎨 Theme Configuration

The project uses a custom Tailwind CSS v4 theme defined in `src/index.css`. Key colors include:

-   `wa-green`: The iconic WhatsApp brand color (`#00a884`)
-   `wa-outgoing`: Bubble color for sent messages (`#d9fdd3`)
-   `wa-incoming`: Bubble color for received messages (`#ffffff`)
-   `wa-bg`: Global application background (`#f0f2f5`)
-   `wa-primary`: Main text color (`#111b21`)

---

## 🚀 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Run in Development Mode
```bash
npm run dev
```

### 3. Build for Production
```bash
npm run build
```

---

## 📖 Component Breakdown

### 1. **Sidebar Navigation (`SideNav.jsx`)**
This component handles the primary "View State" (Chats, Status, Channels, Calls). It uses a modular array of icons to render the navigation items dynamically.

### 2. **Message System (`MessageArea.jsx` & `MessageBubble.jsx`)**
The message system uses a flexible flex-column layout. Sent messages are right-aligned with the `wa-outgoing` color, while received messages are left-aligned with `wa-incoming`. The "tail" of the bubble is created using absolute positioning for pixel perfection.

### 3. **Search Logic (`App.jsx`)**
Searching is handled via a `useMemo` hook that filters the active tab's data based on the `searchTerm` local state, ensuring high performance even with large lists.

---

## ✅ Future Improvements
-   [ ] Dark Mode support using Tailwind's `dark:` classes.
-   [ ] Real-time Socket.io integration for true multi-device chatting.
-   [ ] File sharing and Voice Note recording functionality.
-   [ ] Profile customization screen.

---

### 🛡️ Privacy & Encryption
This project includes the "End-to-end encrypted" UI banners to reflect WhatsApp's security standards. Note: This is a frontend clone for demonstration purposes and does not include actual encryption logic.
