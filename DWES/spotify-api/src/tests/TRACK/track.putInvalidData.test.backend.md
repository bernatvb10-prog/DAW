# Prova put track amb dades no vàlides

**Descripció:** Comprovar que l'API rebutja l'actualització d'una pista quan les dades enviades no són vàlides.

**Petició a Insomnia:**

```http
PUT http://localhost:3000/tracks/E3CC0EA4-B307-46BC-8232-ED422E300552
Content-Type: application/json
```

Cos JSON:

```json
{
  "title": "",
  "artist": "2441AEA9-31D9-4A4C-AA8D-229A40755603",
  "duration": 120
}
```

La pista indicada existeix i l'artista `Javi Puado` també existeix, però el camp `title` és buit i no és vàlid.

**Resultat esperat:**

- Codi HTTP: `400 Bad Request`.
- El cos de la resposta conté el missatge `Invalid data`.
- La pista no s'actualitza.

Exemple de resposta:

```json
{
  "message": "Invalid data"
}
```

**Resultat obtingut:**

- Codi HTTP: `400 Bad Request`.
- L'API ha rebutjat les dades no vàlides.
- La pista no s'ha actualitzat.

```json
{
  "message": "Invalid data"
}
```

**RESULTAT CORRECTE**
