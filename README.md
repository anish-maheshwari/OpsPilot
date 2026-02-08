# AI DevOps Command Center 🛠️🤖

An AI-powered DevOps Command Center that transforms natural language prompts into professional, real-time dashboard components. Built with **Next.js**, **Tambo Generative UI**, and **Tailwind CSS**.

## ✨ Features

- **Generative UI**: Type prompts like *"Show production system health"* and watch the dashboard build itself.
- **DevOps Component Catalog**:
  - **Status Cards**: High-level metrics with real-time trends.
  - **Log Tables**: Terminal-style log outputs with severity highlighting.
  - **Incident Timelines**: Visual progression of system alerts and resolutions.
  - **Action Checklists**: Interactive, critical-step-aware deployment guides.
- **Professional DevOps Theme**: A deep-slate, high-contrast dark mode inspired by Datadog and Grafana.
- **Live Commands**: Predefined demo scenarios for quick testing.

## 🚀 Getting Started

### Prerequisites
- Node.js 18.x or later
- A [Tambo.ai](https://tambo.ai) API Key

### Local Installation
1. **Clone the repository**:
   ```bash
   git clone <YOUR_REPO_URL>
   cd my-gen-ui
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment Variables**:
   Create a `.env.local` file in the root directory and add your Tambo API key:
   ```env
   NEXT_PUBLIC_TAMBO_API_KEY=your_api_key_here
   NEXT_PUBLIC_TAMBO_URL=https://api.tambo.ai/v1
   ```

4. **Run the development server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000/chat](http://localhost:3000/chat) (or just `/`) to see the Command Center.

## ☁️ Deployment (AWS EC2)

This project includes an automated deployment script `deploy.sh` designed for Ubuntu instances.

### 1. Prepare your EC2 Instance
- Use **Ubuntu 22.04 LTS** or later.
- Ensure your Security Group allows **Inbound HTTP (Port 80)** traffic.

### 2. Run the Deployment Script
SSH into your instance and run:
```bash
# Clone the repository
git clone <YOUR_REPO_URL>
cd my-gen-ui

# Run the automated deployer
chmod +x deploy.sh
./deploy.sh
```

**Note**: During the script execution, you will be prompted to enter your **Tambo API Key**. This ensures your production build is correctly wired.

## 📖 How to Demo

1. Navigate to the `/chat` page.
2. Use the **Smart Suggestions** at the bottom:
   - **System Health**: Renders live metrics.
   - **Investigate Outage**: Generates a visual incident timeline.
   - **Rollback Plan**: Creates an interactive deployment checklist.
3. Drag components from the chat thread to the **Canvas** on the right to build your persistent Ops dashboard.

---
*Built for the Gen-UI Hackathon.*
