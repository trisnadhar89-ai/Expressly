# EXPRESSLY - Your Voice, Your Way.
Picture communication board for Android. 5 categories x 25 pictures, spoken aloud, Call Family with sound,
animated opening screen, your own logo. The APK is built FREE by GitHub (no Android Studio needed).

## STEP 1 - Create a GitHub account
1. Go to https://github.com/signup. Enter email, password, username. Verify the email code.

## STEP 2 - Create the repository
1. Click **+** (top right) > **New repository**.
2. Name: `expressly`. Choose **Public**. Click **Create repository**.

## STEP 3 - Upload the project
1. Unzip `expressly.zip` on your computer. Open the `expressly` folder.
2. In your new repository click **uploading an existing file**.
3. Select ALL items inside the folder (assets, public, src, index.html, package.json, capacitor.config.json,
   vite.config.js, README.md, .gitignore, .github) and drag them in. Do NOT upload `node_modules`.
4. IMPORTANT: the `.github` folder is hidden. On Windows open the folder > View > Show > Hidden items.
   If it still does not upload, do this: **Add file > Create new file**, type
   `.github/workflows/android.yml` as the name, open the same file from the unzipped folder in Notepad,
   copy all the text, paste it, click **Commit changes**.
5. Click **Commit changes** (green button).

## STEP 4 - GitHub builds the APK
1. Click the **Actions** tab. A job called **Build Android APK** starts (yellow circle).
2. Wait 5-10 minutes until it shows a green tick. If it does not start: click **Build Android APK** on the left > **Run workflow**.

## STEP 5 - Download the APK
1. Go to the repository main page. On the right side click **Releases** > **Expressly APK v1.x**.
2. Under **Assets** tap **Expressly.apk** to download. (Also in Actions > the run > Artifacts.)

## STEP 6 - Install on your Android phone
1. Open the repository on your phone in Chrome (or send the APK by WhatsApp/Drive/USB).
2. Download `Expressly.apk` and tap it.
3. If asked, allow **Install unknown apps** for Chrome (Settings > Apps > Chrome > Install unknown apps).
4. Tap **Install** > **Open**. You will see the Expressly logo and the opening animation, then the app.
5. If Play Protect warns "unsafe app", tap **More details > Install anyway** (normal for apps outside Play Store).

## STEP 7 - Test
1. Turn the media volume up. 2. Tap every picture: the sentence shows and is spoken. 3. Tap the speaker to repeat, X to clear.
4. Family: tap a person (alarm + "I need you"), tap Call and save a number.
5. Voice needs Google Text-to-Speech: Settings > System > Languages > Text-to-speech output > Google.

## Troubleshooting
- Red cross in Actions: click the run > the red step to read the error. Most common cause: files missing; re-upload everything.
- `.github` missing: use the "Create new file" method in Step 3.
- No Releases section: Actions run must be green; also Settings > Actions > General > Workflow permissions > "Read and write permissions" > Save, then re-run.
- No sound: volume up, silent mode off, install Google Text-to-Speech from Play Store.
- Want a new logo/name: replace `assets/*.png` and `public/logo.png`, change `appName` in `capacitor.config.json`, commit again.

## Folder structure
```
expressly/
├─ assets/ (icon + splash source images)   ├─ capacitor.config.json (app name Expressly)
├─ public/ (logo.png, icons, manifest)     ├─ index.html, package.json, vite.config.js
├─ src/ (App.jsx, data.js, styles.css)     └─ .github/workflows/android.yml (builds APK)
```
