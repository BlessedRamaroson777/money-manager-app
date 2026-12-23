// Prépare le dossier hosting/ publié sur Firebase Hosting (offre gratuite).
//
//   npm run publier   -> regroupe le SDK, copie la page dans hosting/, puis la met en ligne
//
// L'APK charge cette adresse : chaque publication est reçue au prochain lancement,
// sans réinstaller l'APK. Hors ligne, l'app utilise la dernière version gardée par sw.js.
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const root = path.join(__dirname, '..');
const out = path.join(root, 'hosting');
const WEB_FILES = ['index.html', 'manifest.json', 'sw.js', 'icon.svg', 'DancingScript.ttf', 'firebase-config.js', 'firebase-sdk.js', 'sync.js'];

require('./build-firebase');

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
for (const file of WEB_FILES) {
    const src = path.join(root, file);
    if (!fs.existsSync(src)) throw new Error(`Fichier manquant: ${file}`);
    fs.copyFileSync(src, path.join(out, file));
}
console.log(`📄 ${WEB_FILES.length} fichiers prêts dans hosting/`);

if (process.argv.includes('--sans-envoi')) process.exit(0);

// Envoi (demande une fois `firebase login` sur ce PC)
execSync('firebase deploy --only hosting', { cwd: root, stdio: 'inherit', shell: true });
console.log('✅ Publié. L\'APK recevra cette version au prochain lancement (connexion internet).');
