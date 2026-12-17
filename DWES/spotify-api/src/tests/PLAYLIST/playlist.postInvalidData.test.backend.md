# Prova post playlist amb dades no vàlides

**Descripció:** Comprovar que l'API rebutja la creació d'una playlist quan les dades no són vàlides.

**Petició a Insomnia:**

```http
POST http://localhost:3000/playlists
Content-Type: application/json
```

Cos JSON:

```json
{
  "title": "",
  "user": "95E30139-D7D4-4BBF-9293-495807DCD9CD"
}
```

L'usuari indicat existeix, però el títol és buit i no és vàlid.

**Resultat esperat:**

- Codi HTTP: `400 Bad Request`.
- El cos de la resposta conté el missatge `Invalid data`.
- No es crea cap playlist.

Exemple de resposta:

```json
{
  "message": "Invalid data"
}
```

**Resultat obtingut:**

- Codi HTTP: `400 Bad Request`.
- L'API ha rebutjat les dades no vàlides.
- No s'ha creat cap playlist.

```json
{
  "message": "Invalid data"
}
```

**RESULTAT CORRECTE**
