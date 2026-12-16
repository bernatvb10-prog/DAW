# Prova post track sense title

**Descripció:** Comprovar que l'API rebutja la creació d'una pista quan falta el camp obligatori `title`.

**Petició a Insomnia:**

```http
POST http://localhost:3000/tracks
Content-Type: application/json
```

Cos JSON:

```json
{
  "artist": "2441AEA9-31D9-4A4C-AA8D-229A40755603",
  "duration": 111
}
```

**Resultat esperat:**

- Codi HTTP: `400 Bad Request`.
- El cos de la resposta conté el missatge `Invalid data`.
- No es crea cap pista.

Exemple de resposta:

```json
{
  "message": "Invalid data"
}
```

**Resultat obtingut:**

- S'ha enviat la petició sense el camp `title`.
- Codi HTTP: `400 Bad Request`.
- No es crea cap pista.
- El cos de la resposta conté el missatge `Invalid data`.

```json
{
    "artist": "2441AEA9-31D9-4A4C-AA8D-229A40755603",
    "duration": 111
}
```

```json
{
  "message": "Invalid data"
}
```

**RESULTAT CORRECTE**
