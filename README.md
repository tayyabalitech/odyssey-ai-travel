# OdysseyAI 🌍✈️

**OdysseyAI** is a cutting-edge, AI-powered travel planning application designed to revolutionize how you explore the world. By leveraging advanced AI to suggest tailored destinations, generating comprehensive itineraries, and integrating real-time bookings, OdysseyAI transforms the complex task of travel planning into a seamless, inspiring experience.

![OdysseyAI Preview](https://via.placeholder.com/1200x600?text=OdysseyAI+Travel+Interface)

## 🚀 Key Features

-   **🤖 AI-Powered Trip Planning:** Receive personalized destination suggestions and daily itineraries based on your budget, interests, and travel style.
-   **🏨 Real-time Booking Integrations:** Connect directly with travel agencies or book accommodations and flights within the app.
-   **📍 Interactive Route Optimization:** Visualize your travel routes with Leaflet maps and optimize paths for maximum efficiency.
-   **💬 Community Reviews:** Access real-world feedback and ratings shared by other travelers to make informed decisions.
-   **⚡ Seamless Performance:** Built with React 19, Vite, and Tailwind CSS for a lightning-fast user experience.

## 🛠️ Tech Stack

-   **Frontend:** [React 19](https://reactjs.org/), [Vite](https://vitejs.dev/), [Tailwind CSS](https://tailwindcss.com/)
-   **AI Engine:** [Google Gemini API](https://ai.google.dev/)
-   **Backend/BaaS:** [Firebase](https://firebase.google.com/) (Auth, Firestore)
-   **Mapping:** [Leaflet](https://leafletjs.com/) / [React Leaflet](https://react-leaflet.js.org/)
-   **Animations:** [Motion](https://motion.dev/)
-   **Deployment:** [Cloud Run](https://cloud.google.com/run) via [Docker](https://www.docker.com/)

## 📦 Project Structure

```text
├── src/
│   ├── components/       # Reusable UI components
│   ├── services/         # Firebase and Gemini API integrations
│   ├── lib/              # Utility functions
│   ├── App.tsx           # Main application logic and routing
│   └── main.tsx          # Entry point
├── server.js             # Express server for production hosting
├── Dockerfile            # Container configuration for Cloud Run
├── firebase-blueprint.json # Firestore data schema
└── firestore.rules       # Security rules for Firestore
```

## ⚙️ Installation & Setup

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-username/odyssey-ai.git
    cd odyssey-ai
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Environment Variables:**
    Create a `.env` file in the root directory and add your API keys:
    ```env
    VITE_GEMINI_API_KEY=your_gemini_api_key
    # Add other Firebase/Vite variables as needed
    ```

4.  **Start the development server:**
    ```bash
    npm run dev
    ```

## 🚢 Deployment (Cloud Run)

This project is configured for easy deployment to **Google Cloud Run** using the provided `Dockerfile`.

### Prerequisites
- Google Cloud SDK installed.
- Docker installed (optional, if building locally).

### Step-by-Step Deployment

1.  **Build and Push to Google Artifact Registry:**
    ```bash
    gcloud builds submit --tag gcr.io/your-project-id/odyssey-ai
    ```

2.  **Deploy to Cloud Run:**
    ```bash
    gcloud run deploy odyssey-ai \
      --image gcr.io/your-project-id/odyssey-ai \
      --platform managed \
      --region us-central1 \
      --allow-unauthenticated
    ```

## 📧 Contact

**Tayyab Ali**
- GitHub: [tayyabalitech](https://github.com/tayyabalitech)
- LinkedIn: [tayyabalitech](https://linkedin.com/in/tayyabalitech)
- Email: [tayyabalitechpro@gmail.com](mailto:tayyabalitechpro@gmail.com)

Project Link: [https://github.com/tayyabalitech/odyssey-ai-travel](https://github.com/tayyabalitech/odyssey-ai-travel)

---
*Built with ❤️ by the Tayyab Ali.*
