# Turn on the admin page (one time)
1. console.firebase.google.com: create a project (or reuse one), add a Web app.
2. Authentication > Sign-in method: enable Google.
3. Authentication > Settings > Authorized domains: add your Vercel domain.
4. Firestore Database: create it, open Rules, paste `firestore.rules`, Publish.
   If the project already has rules for another app, add only the `match /site/content` block.
5. Copy `.env.example` to `.env.local` and fill in the web app config. Add the same four variables in Vercel > Settings > Environment Variables.
6. `npm install`, `npm run dev`, then redeploy.

Edit at `your-site/#admin`. Press "Save changes", then reload the portfolio.
