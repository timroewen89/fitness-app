# Momentum Fitness Tracker 2.9

## Publiceren met GitHub Pages

1. Upload de inhoud van deze map naar de hoofdmap van je repository.
2. Open in GitHub **Settings → Pages**.
3. Kies **Deploy from a branch**, branch **main** en map **/(root)**.
4. Open het gepubliceerde adres in Safari op je iPhone.
5. Kies **Delen → Zet op beginscherm → Open als web-app**.

Upload alle bestanden en behoud de map `icons`. De app gebruikt `manifest.webmanifest` en `service-worker.js` voor installatie en offline gebruik.

De persoonlijke voortgang wordt in de browser op het apparaat opgeslagen. Gebruik regelmatig **Profiel → Back-up downloaden**. Je kunt de back-up daarbij met een wachtwoord versleutelen (aanbevolen: het bestand bevat je gezondheidsgegevens). Let op: alle websites op hetzelfde `github.io`-account delen dezelfde browseropslag; gebruik voor maximale afscherming een eigen (sub)domein.

## Ontwikkelen

De testsuite draait met [Playwright](https://playwright.dev): `npm install`, `npx playwright install chromium` en daarna `npm test`. De tests draaien ook automatisch via GitHub Actions bij elke push en pull request.

Versie 2.9 voegt een nauwkeurig, grotendeels plantaardig weekmenu toe, houdt eiwit op peil bij calorieaanpassingen en volgt vezels, groente, fruit en vocht. Eigen voeding kan nu ook een gepland menu-item vervangen zonder dubbeltelling. Het trainingsplan bevat daarnaast instelbare trainingsdagen en concrete progressieregels.

Sinds versie 2.13 bestaat het programma uit vier full-body kettlebelltrainingen per week (12, 16 en 20 kg), om de dag en elk 20–30 minuten inclusief warming-up en cooling-down. Omdat vier dagen niet volledig om de dag in een week passen, volgen dag 4 en dag 1 op elkaar; training D is daarom de lichtste. Het programma staat in `program.js`. De conditiemeting in week 1, 5 en 9 is een swing-test (aantal swings met 12 kg in 5 minuten).
