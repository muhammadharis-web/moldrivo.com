// Moldrivo AI Configuration
// NOTE: The Gemini API key lives ONLY in the backend's .env file.
// The frontend never sees it. Chat requests go through the Express proxy.
export const CONFIG = {
    // Backend chat endpoint (same-origin, served by Express / Vite proxy)
    API_ENDPOINT: "/api/chat",

    // URLs for actions
    URLS: {
        booking: "https://calendly.com/moldrivo",
        whatsapp: "https://wa.me/923172557721",
        email: "mailto:hello@moldrivo.com"
    }
};