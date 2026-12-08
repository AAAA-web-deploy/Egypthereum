# Egypthereum website

A self-contained responsive static landing page based on the supplied banner, logo and website design reference. No packages, build process, external scripts, external fonts, or wallet connection required.

Live site: https://egypthereum.site/

## Run locally
Open `index.html` in your browser, or serve this directory with `python -m http.server 8000` and open `http://localhost:8000`. To deploy, upload the contents of this folder (including `assets/`) to any static website host.

## Before publishing
Edit `config.js` to set the official contract address, X account and Telegram link. Empty social URLs show a coming-soon notification; the contract shows Coming Soon until a valid 40-digit Ethereum address is configured. The Copy button copies the displayed value. Verify the token supply, tax, LP burn plan, ownership and DEX before publication; these were taken from the design mockup and are not independently verified. The current LP/ownership labels are provisional. The footer makes clear that the project is independent and the narrative reference is not an endorsement. Update the Open Graph image URL in `index.html` to an absolute production URL after deployment.

## Files
- `index.html`: page structure and inline vector icons
- `styles.css`: layout, responsive breakpoints, visual styling
- `config.js`: launch details and community URLs
- `script.js`: copy, navigation, social link behavior
- `assets/`: original banner and logo plus decorative crops from the generated mockup

The layout recreates the supplied design using real HTML elements, not a single screenshot. Some decorative artwork, fonts, and effects are approximations. All artwork is included locally.
