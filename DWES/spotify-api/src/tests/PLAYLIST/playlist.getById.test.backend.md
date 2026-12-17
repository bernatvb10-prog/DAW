# Prova get playlist by ID

**Descripció:** Comprovar que l'API obté una playlist concreta mitjançant la seva ID.

**Petició a Insomnia:**

```http
GET http://localhost:3000/playlists/CD3B470B-5B6E-4E47-AE80-4D031AAE3793
```

**Resultat esperat:**

- Codi HTTP: `200 OK`.
- La resposta conté la playlist amb els camps `id`, `title` i `user`.

Exemple de resposta:

```json
{
  "id": "CD3B470B-5B6E-4E47-AE80-4D031AAE3793",
  "title": "La meva playlist",
  "user": "95E30139-D7D4-4BBF-9293-495807DCD9CD"
}
```

**Resultat obtingut:**

- Codi HTTP: `200 OK`.
- S'ha retornat únicament la playlist amb la ID indicada.
- Les dades de la playlist són correctes.

```json
{
  "id": "CD3B470B-5B6E-4E47-AE80-4D031AAE3793",
  "title": "La meva playlist",
  "user": "95E30139-D7D4-4BBF-9293-495807DCD9CD"
}
```

**RESULTAT CORRECTE**
