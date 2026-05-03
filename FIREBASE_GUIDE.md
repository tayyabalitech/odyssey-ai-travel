# Firebase Production Setup Guide for NomadAI

To connect this application to your own Firebase project for production, follow these steps:

### 1. Create a Firebase Project
- Go to the [Firebase Console](https://console.firebase.google.com/).
- Click **Add Project** and follow the setup steps.

### 2. Enable Authentication
- In the left sidebar, go to **Build > Authentication**.
- Click **Get Started**.
- **IMPORTANT**: Enable **Email/Password** in the **Sign-in method** tab. This is required for your username/password login to work.
- Also enable **Google** if you want to support it later.
- Go to the **Settings** tab and find **Authorized domains**.
- Click **Add domain** and add these two URLs (exactly as shown):
  1. `ais-dev-nycwjteamwa2af263wsa4i-149907902273.asia-southeast1.run.app`
  2. `ais-pre-nycwjteamwa2af263wsa4i-149907902273.asia-southeast1.run.app`

### 2.1 Troubleshooting Verification Emails
If you are not receiving emails:
1. **Check Spam:** Look in your Junk/Spam folder for an email from `noreply@trip-planner-efba3.firebaseapp.com`.
2. **Templates Tab:** In Firebase Authentication, click the **Templates** tab.
   - Click **Email address verification**.
   - Ensure it is enabled.
   - Try changing the "Sender name" to something simple like "NomadAI".
3. **Save Template:** Sometimes simply clicking **Save** on the template activates the service.

### 3. Create a Firestore Database
- Go to **Build > Firestore Database**.
- Click **Create Database**.
- Choose a region close to your users.
- Start in **Test Mode** (you will replace these rules with the ones in `firestore.rules` later).

### 4. Register the Web App
- On the Project Overview page, click the **Web icon (</>)**.
- Register the app and copy the `firebaseConfig` object.
- **IMPORTANT**: Replace the contents of `firebase-applet-config.json` in this project with your new config.

### 5. Deploy Security Rules
- Copy the content of the `firestore.rules` file in this project.
- In the Firebase Console, go to **Firestore Database > Rules** and paste the content there.
- Click **Publish**.

### 6. Set Environment Variables
- Ensure your `GEMINI_API_KEY` is set in your environment or the "Secrets" panel of your hosting provider.
