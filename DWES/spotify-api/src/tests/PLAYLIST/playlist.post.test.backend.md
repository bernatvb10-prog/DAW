# Prova post playlist

**Descripció:** Comprovar que l'API crea una playlist nova amb dades vàlides.

**Petició a Insomnia:**

```http
POST http://localhost:3000/playlists
Content-Type: application/json
```

Cos JSON:

```json
{
  "title": "Playlist de prova",
  "user": "95E30139-D7D4-4BBF-9293-495807DCD9CD"
}
```

L'ID d'usuari correspon a `email@gmail.com`, existent a la base de dades.

**Resultat esperat:**

- Codi HTTP: `201 Created`.
- La resposta indica `success: true` i `code: 201`.
- El camp `data` conté la playlist creada: `id`, `title` i `user`.
- La base de dades genera la ID de la nova playlist.

Exemple de resposta (`id` és generada per la base de dades):

```json
{
  "success": true,
  "code": 201,
  "data": {
    "id": "<UUID generada per la base de dades>",
    "title": "Playlist de prova",
    "user": "95E30139-D7D4-4BBF-9293-495807DCD9CD"
  }
}
```

**Resultat obtingut:**

- Codi HTTP: `201 Created`.
- La playlist s'ha creat correctament per a l'usuari indicat.
- La resposta conté la playlist creada i la seva ID generada per la base de dades.

**RESULTAT CORRECTE**
