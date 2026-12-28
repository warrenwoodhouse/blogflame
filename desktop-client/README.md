# BlogFlame Desktop Client

Admin client for BlogFlame. Create or edit posts. Create or edit pages. Add or remove members. Activate or deactivate plugins. Place widgets in the sidebar, the footer or off. Choose the live theme. Edit blog settings. Publish through GitHub with a fine-grained token or export a ZIP plus config for manual upload.

## Standalone use, no install

Open `index.html` in a desktop browser. Everything works locally. Work saves in that browser on that computer. Export regularly through the Publish tab.

## Electron app

This folder is Electron-ready. It is not a packaged installer yet. Packaging needs Node.js on the build computer:

1. Install Node.js.
2. Run `npm install` inside this folder.
3. Run `npm start` to launch the client as a desktop app.
4. Run `npm run dist` to build an installer for the current operating system through electron-builder.

Honest limits: installers are built per operating system. Windows installers build best on Windows. macOS installers need a Mac. Code signing needs paid developer accounts on some platforms, so unsigned builds may show operating system warnings.

## Publishing

GitHub publishing uses the Contents API with a fine-grained personal access token scoped to the blog repository. The token stays in session storage. It is never written into exported files. Keep it secret.

Visitors cannot change themes, plugins or widgets. Those choices live in admin settings here, then travel in `assets/config.js`. The public footer names the theme in use.
