# Prova put artist amb dades no vàlides

**Descripció:** Comprovar que l'API rebutja l'actualització d'un artista quan les dades enviades no són vàlides.

**Petició a Insomnia:**

```http
PUT http://localhost:3000/artists/2441AEA9-31D9-4A4C-AA8D-229A40755603
Content-Type: application/json
```

Cos JSON:

```json
{
  "artistName": "",
  "realName": "Javi Puado",
  "country": "75D85B44-2BDE-4DE7-9ED4-3F8B3297605E"
}
```

L'ID correspon a un artista existent i el país indicat és `Ireland`, però `artistName` és buit i no és vàlid.

**Resultat esperat:**

- Codi HTTP: `400 Bad Request`.
- El cos de la resposta conté el missatge `Invalid data`.
- L'artista no s'actualitza.

Exemple de resposta:

```json
{
  "message": "Invalid data"
}
```

**Resultat obtingut:**

- Codi HTTP: `400 Bad Request`.
- L'API ha rebutjat les dades no vàlides.
- L'artista no s'ha actualitzat.

```json
{
  "message": "Invalid data"
}
```

**RESULTAT CORRECTE**
