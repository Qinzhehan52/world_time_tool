# World Time Converter Chrome Extension

[中文文档](README_zh-CN.md)

A powerful and user-friendly Chrome extension for developers and professionals to convert timestamps and world times across different timezones instantly.


## ✨ Key Features

### 1. Timestamp Converter
*   **Dual Input Modes**: Separate input fields for Unix timestamps in **Seconds** and **Milliseconds**.
*   **Auto-Sync**: Automatically synchronizes values between seconds and milliseconds fields.
*   **Smart Paste**: Intelligent clipboard pasting that detects timestamp magnitude (seconds vs ms) and populates the correct field.
*   **Quick Actions**: One-click buttons to set current time ("Now"), clear inputs, or paste from clipboard.
*   **Real-time Conversion**: Instantly converts the timestamp to all your configured target timezones.

### 2. World Time Converter (Date & Time)
*   **Precise Input**: Select Date and Time with **seconds precision**.
*   **Source Timezone Selector**: 
    *   Searchable dropdown with filtering by name or offset.
    *   Categorized by continent for easy navigation.
    *   **Recent History**: Remembers your frequently used source timezones.
*   **Smart Date Paste**: 
    *   Pastes ISO strings (e.g., `2023-01-01T12:00:00Z`) converting them to the selected source timezone.
    *   Pastes local strings (e.g., `2023-01-01 12:00`) as literal values without unwanted timezone shifts.
*   **Reverse Calculation**: Automatically generates corresponding Unix timestamps (Seconds & Ms) for the selected date/time.

### 3. Personalized Results
*   **Multi-Timezone Support**: View converted times for multiple target timezones simultaneously.
*   **One-Click Copy**: Easily copy formatted time strings or timestamps to your clipboard.
*   **Custom Formatting**: Define your preferred date/time display format (e.g., `yyyy-MM-dd HH:mm:ss`, `MM/dd/yyyy h:mm a`).

### 4. Settings & Customization
*   **Manage Timezones**: Add or remove target timezones to track.
*   **Format Templates**: Choose from preset date formats or create your own custom pattern.
*   **Persistent Storage**: Your preferences, target timezones, and history are saved automatically.

## 🛠️ Installation & Development

### Prerequisites
*   Node.js (v18 or higher)
*   npm or yarn

### Setup
1.  Clone the repository:
    ```bash
    git clone https://github.com/Qinzhehan52/world_time_tool.git
    cd world_time_tool
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```

### Build
To build the extension for production:
```bash
npm run build
```
This will generate a `dist` folder containing the compiled extension.

### Load into Chrome
1.  Open Chrome and navigate to `chrome://extensions/`.
2.  Enable **Developer mode** in the top right corner.
3.  Click **Load unpacked**.
4.  Select the `dist` folder generated in the previous step.

## 💻 Tech Stack
*   **Framework**: React 18 + TypeScript
*   **Build Tool**: Vite + CRXJS Plugin
*   **Styling**: TailwindCSS
*   **Date Library**: date-fns & date-fns-tz (v3)
*   **Icons**: Lucide React

## 📄 License
MIT

## 🤖 AI Acknowledgement
This project was developed with the assistance of [Trae](https://www.trae.ai), an AI-powered IDE.

