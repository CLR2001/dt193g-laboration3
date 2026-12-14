# ◈ Laboration 3 - DT193G

Detta repository innehåller en webbapplikation byggd med Vue.js och Tailwind CSS för att hantera spel i en spelkatalog.

## ✦ Projektbeskrivning

Denna webbplats kan visa, skapa och ta bort spel mot ett backend-API. Formuläret är uppdelat i en egen `GameForm`-komponent som kommunicerar med `GamesView` via `props` och `emit`, samt använder `v-model` för tvåvägsbindning och reaktiv data.

## ⚙ Funktioner

- **Lista och hantera spel:** Hämtar spel från API:et och uppdaterar listan när spel skapas eller tas bort.

- **Skapa nytt spel (`GameForm`):** Formulär med validering och tvåvägsbindning (`v-model`) som skickar data till `GamesView` med `emit`.

- **API-integration (`gamesService`):** Hanterar `POST`- och `DELETE`-anrop.

## ⌨ Installation & Setup

1. **Klona projektet:**

   ```sh

   git clone https://github.com/CLR2001/dt193g-laboration3.git

   ```

2. **Installera beroenden:**

   ```sh

   npm install

   ```

3. **Starta projektet:**

   ```sh

   npm run dev

   ```

   Eller

   ```sh

   npm run build

   npm run preview

   ```

## ⬀ Länk till webbplats

[Webbplats](<[https://.clr-server.com/](https://dt193g-laboration3.clr-server.com/)>)

## ⬢ Utvecklare

**Ludvig Rosenqvist** — _Student_

🔗 [GitHub](https://github.com/CLR2001)
