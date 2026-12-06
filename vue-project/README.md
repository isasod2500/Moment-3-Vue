# Laboration 3 - Ramverk

## [Render](https://lab2-2-nestjs-fastify.onrender.com/)
## `clone https://github.com/isasod2500/Moment-3-Vue.git`

Webbplatsen är skapad med Vue.js i TypeScript och med Tailwind som CSS ramverk. Webbplatsen är en så kallad SPA, Single Page Application, som inte använder sig av dem traditionella HTML-undersidorna utan av komponenter och views. Views är inte unika för Vue, de används i andra ramverk fast med annat namn. 

En SPA fungerar så att man bygger upp en huvudfil, i mitt fal `App.ts`, och delar av denna fil byts ut vid behov. Til exempel ändras aldrig min Nav eller Footer, så filerna för dem ligger alltid kvar i App.ts. Dock kan huvudinnehållet så som startsidan, listan på underverken och om sidan ändras. Då byts huvudinnehållet ut och allt annat behålls. Hela sidan laddas inte om, utan endast det innehåll som ska bytas ut.

Jag har skapat en webbplats likt laboration 2, men i denna finns en startsida som förklarar mitt fritidsintresse, en undersida för listan på underverk, en undersida för ett specifikt underverk och slutligen en undersida som förklarar mitt arbete med Vue.
Med formulär kan man lägga till sina egna, med validering för fälten. Dessa sparas i en MongoDB databas och hämtas ut med CRUD-förfrågningar.

## Användning

| Ändpunkt       | Metod      | Funktion |
| :--------- | :-------- | :------ |
| /api/wonder  | GET  | Hämtar samtliga underverk  |          
| /api/wonder/:id | GET  | Hämta specifikt underverk utefter id      |          
|   /api/wonder         |       POST    |   Skicka in nytt underverk      |          
|   /api/wonder/:id         |      PUT     |    Uppdatera specifikt underverk     |        
|     /api/wonder/:id       |    DELETE       |    Radera specifikt underverk     |          


Datastruktur vid lyckad GET:
````
{
  "success": true,
  "data": [
    {
      "_id": "6afd9ee4232e56c255491485",
      "country": "Egypten",
      "year": 280,
      "survived": false,
      "era": "BC",
      "name": "Fyrtornet på Faros"
    }
}
  ````
