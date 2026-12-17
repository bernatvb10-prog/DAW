# Prova get playlists

**Descripció:** Comprovar que l'API obté totes les playlists de la base de dades amb les dades dels seus usuaris.

**Petició a Insomnia:**

```http
GET http://localhost:3000/playlists
```

**Resultat esperat:**

- Codi HTTP: `200 OK`.
- El cos de la resposta és una matriu de playlists.
- Cada playlist conté els camps `id`, `title`, `user` i `userEmail`.

Exemple de resposta:

```json
[
  {
    "id": "B0BFCE8C-784B-471C-B971-2AE1738CEBFE",
    "title": "LlistaUserAutenticat",
    "user": "A1B10C44-8E67-4D4D-9A78-18F0F3C677B8",
    "userEmail": "usuari2@gmail.com"
  }
]
```

**Resultat obtingut:**

- Codi HTTP: `200 OK`.
- Es mostren totes les playlists i els seus usuaris correctament.

```json
[
  {
    "id": "B0BFCE8C-784B-471C-B971-2AE1738CEBFE",
    "title": "LlistaUserAutenticat",
    "user": "A1B10C44-8E67-4D4D-9A78-18F0F3C677B8",
    "userEmail": "usuari2@gmail.com"
  },
  {
    "id": "CD3B470B-5B6E-4E47-AE80-4D031AAE3793",
    "title": "La meva playlist",
    "user": "95E30139-D7D4-4BBF-9293-495807DCD9CD",
    "userEmail": "email@gmail.com"
  },
  {
    "id": "EE24EE4A-5304-4707-A7E1-799FB39D8171",
    "title": "Segona playlist",
    "user": "95E30139-D7D4-4BBF-9293-495807DCD9CD",
    "userEmail": "email@gmail.com"
  }
]
```

**RESULTAT CORRECTE**
