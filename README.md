# Zeynep Grafana Panel Plugin

This repository contains a **custom Grafana Panel Plugin** developed for data visualization purposes.  
The project demonstrates how to build, configure, and integrate a custom panel into Grafana using modern frontend technologies.

---

## 📌 Project Overview

Grafana is a widely used open-source platform for monitoring, visualization, and analytics.  
This project focuses on extending Grafana’s capabilities by developing a **custom panel plugin** that can be embedded into dashboards and configured through Grafana’s plugin system.

The plugin is designed with simplicity and extensibility in mind, following Grafana’s official panel plugin development guidelines.

---

## 🎯 Project Objectives

- Understand Grafana’s plugin architecture
- Develop a custom panel plugin using modern frontend tools
- Learn how to provision dashboards and datasources
- Practice clean project structure and documentation
- Deliver an academic-level project suitable for submission

---

## 🧩 Features

- Custom Grafana panel component
- React-based UI for panel rendering
- Configurable panel options
- Provisioned dashboards and datasources
- Automated test structure
- Clean and modular project layout

---

## 🗂 Project Structure
├── src/                        # Plugin source code
│   ├── components/             # React panel components
│   │   └── SimplePanel.tsx
│   ├── img/                    # Plugin assets (icons, images)
│   ├── module.ts               # Plugin entry point
│   ├── plugin.json             # Grafana plugin configuration
│   ├── types.ts                # Type definitions
│   └── README.md               # Source-level documentation
│
├── provisioning/               # Grafana provisioning files
│   ├── dashboards/             # Dashboard definitions
│   └── datasources/            # Datasource configurations
│
├── tests/                      # Automated tests
│   └── panel.spec.ts
│
├── submission/                 # Submission-related assets
│
├── package.json                # Project dependencies and scripts
├── tsconfig.json               # TypeScript configuration
├── docker-compose.yaml         # Optional Grafana setup
└── README.md                   # Project documentation

---

## 🛠 Technologies Used

- **Grafana** – Visualization platform
- **TypeScript** – Strongly typed JavaScript
- **React** – UI rendering for the panel
- **Node.js** – Development environment
- **npm** – Dependency management
- **Jest / Playwright** – Testing tools

---

## ⚙️ Requirements

Before running the project, make sure the following are installed:

- **Node.js** (LTS version recommended)
- **npm** or **yarn**
- **Grafana** (local installation or Docker-based setup)

---

## 🚀 Installation

Install project dependencies:

```bash
npm install

💻 Development

To start the plugin in development mode:
npm run dev
This will enable live reloading and allow you to test changes during development.

⸻

🏗 Build

To create a production-ready build:
npm run build
The build output is generated in the dist/ directory (excluded from version control).

⸻

🧪 Testing

Run automated tests using:
npm test
Tests ensure the panel behaves correctly and follows expected logic.

⸻

📊 Grafana Provisioning

The provisioning/ directory contains configuration files that allow Grafana to automatically load:
	•	Dashboards
	•	Datasources

This simplifies setup and ensures consistency across environments.

⸻

📄 Notes
	•	node_modules/ and dist/ directories are intentionally excluded from version control.
	•	The project follows Grafana’s recommended plugin development practices.
	•	This repository is intended for educational and demonstration purposes.

⸻

🎓 Academic Context

This project was developed as part of an academic coursework focusing on:
	•	Web-based data visualization
	•	Plugin-based software architecture
	•	Practical application of frontend technologies

⸻

📬 Author

Zeynep Kıraç
Management Information Systems (MIS)
Boğaziçi University
