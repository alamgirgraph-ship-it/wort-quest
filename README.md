# Wort Quest

Static web/PWA version of the Wort Quest vocabulary game.

The voice menu lists German voices exposed by the device. Additional male/female voices must be installed in the phone's text-to-speech settings; the browser does not reliably report gender for every voice.

## Google and Facebook sign-in and saved progress

The login menu uses Firebase Authentication popup sign-in, and saves each signed-in user's read-word list and best scores in Firestore under their Firebase UID. To enable it:

1. Create a Firebase project and register a web app.
2. Enable Google and Facebook under **Authentication → Sign-in method**. Facebook also needs a Meta app configured in Firebase.
3. Create a Firestore database and publish the rules in `firestore.rules`.
4. Add the website host (for GitHub Pages, `alamgirgraph-ship-it.github.io`) to **Authentication → Settings → Authorized domains**.
5. Copy the web app's `apiKey`, `authDomain`, `projectId`, and `appId` into `firebase-config.js`.

The Firebase web config is public client configuration; never put a Facebook app secret or other private credential in this file. Usernames and passwords are not collected by this site.
