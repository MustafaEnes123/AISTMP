# AISTMP - All-In-One Smart Management Platform

AISTMP is a modern, comprehensive company management tool built with Next.js, TypeScript, and Tailwind CSS. It provides a centralized dashboard for managing various business operations, including accounting, CRM, HR, inventory, and more.

## 🚀 Features

* **Integrated Modules**: Access specialized tools for Accounting, Analytics, Calendar, Chat, Contacts, CRM, DevTools, Files, HR, Inventory, Marketing, Notes, Projects, Sales, and Tasks.
* **Dual Dashboard Experience**: Features both a Business Dashboard for high-level company overviews and a Personal Dashboard for individual task management.
* **Multilingual Support**: Fully localized interface with support for English, Turkish, German, French, Italian, and Spanish.
* **Smart Setup**: Includes an onboarding process to configure the platform for your specific business needs.
* **Responsive Design**: Built with Tailwind CSS to ensure a seamless experience across desktop and mobile devices.

## 🛠️ Tech Stack

* **Framework**: Next.js 14 (App Router)
* **Language**: TypeScript
* **Styling**: Tailwind CSS
* **State Management**: Zustand
* **Icons**: Lucide React
* **Charts**: Recharts

## 📁 Project Structure

```text
src/
├── app/               # Next.js App Router pages and API routes
│   ├── (modules)/     # Individual business modules (CRM, HR, etc.)
│   ├── api/           # Backend API endpoints
│   └── setup/         # Initial configuration wizard
├── components/        # Reusable UI and layout components
│   ├── dashboard/     # Personal and Business dashboard views
│   ├── layout/        # Sidebar, Header, and MainLayout
│   └── ui/            # Atomic UI components (Buttons, Cards, Inputs)
├── lib/               # Utility functions and internationalization
└── stores/            # Zustand state management stores

```

## 🚥 Getting Started

### Prerequisites

* Node.js 18.x or later
* npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/mustafaenes123/aistmp.git
cd aistmp

```


2. Install dependencies:
```bash
npm install

```


3. Run the development server:
```bash
npm run dev

```


4. Open [http://localhost:3001](http://localhost:3001) in your browser to see the results.

## 📝 License

This project is licensed under the MIT License - see the `LICENSE` file for details.
