Zeynep Kıraç Grafana Panel Plugin

Overview

This project is a custom Grafana panel plugin developed as a final course project.
The plugin demonstrates a React + TypeScript based visualization that dynamically reacts to Grafana time-series data and user-defined configuration options.

The panel renders a custom SVG-based visualization with circles whose size and appearance change according to data and panel options.
It integrates fully with Grafana’s query system and supports light and dark themes.

Developed by: Zeynep Kıraç (2023502096)

⸻

Core Requirements (Mandatory)
	•	Custom Grafana panel plugin implementation
	•	Successfully builds and loads inside Grafana
	•	Displays the developer’s name within the panel UI (“Developed by Zeynep Kıraç”)

⸻

Bonus Features
	•	Custom editable text option for dynamic panel labeling.
	•	Toggle to show or hide the series count.
	•	Adjustable base circle radius for data points.
	•	Custom circle color selection, including optional theme override.
	•	Toggleable developer signature visibility.
	•	Real-time panel customization without page reload.
	•	Responsive SVG rendering that adapts to panel dimensions.
	•	Theme-aware visualization that automatically adapts to Grafana light and dark modes.
	•	Circle radius dynamically adjusts based on the number of active query series.
	•	Maximum radius limit implemented to prevent visual overflow.
	•	Calculated radius value displayed on the panel for transparency.
	•	Extraction and display of the latest numeric value from Grafana time-series queries.
	•	Timestamp of the latest data point displayed for time awareness.
	•	Optional line/point toggle for visual clarity.
	•	Dynamic text option showing the latest value instead of static text.
	•	Smooth scaling for multiple series to prevent overlapping visuals.
	•	Mock/test data integration for quick visualization during development.
	•	Professional documentation and short demo video provided.

⸻

Technical Summary
	•	Query data is accessed via data.series from Grafana.
	•	Visualization is rendered using React and SVG elements.
	•	Panel options are defined through setPanelOptions.
	•	The panel updates automatically when:
	•	Query count changes
	•	Panel options are modified
	•	Grafana theme switches between light and dark modes

⸻

Installation & Development

Prerequisites
	•	Node.js
	•	Docker
	•	Grafana

Run in Development Mode

npm install
npm run build
docker compose up

Grafana will be available at:
http://localhost:3000

⸻

Submission Materials
	•	GitHub repository link
	•	Plugin source code
	•	Screenshot of the plugin running inside Grafana with developer name visible
	•	Short demo video demonstrating functionality

⸻

Author

Zeynep Kıraç (2023502096)
