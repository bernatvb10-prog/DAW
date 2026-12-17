# Prova get artist by ID

**Descripció:** Comprovar que l'API obté un artista concret mitjançant la seva ID.

**Petició a Insomnia:**

```http
GET http://localhost:3000/artists/2441AEA9-31D9-4A4C-AA8D-229A40755603
```

**Resultat esperat:**

- Codi HTTP: `200 OK`.
- La resposta indica `success: true` i `code: 200`.
- El camp `data` conté l'artista amb els camps `id`, `name`, `pseudonym` i `country_id`.

Exemple de resposta:

```json
{
  "success": true,
  "code": 200,
  "data": {
    "id": "2441AEA9-31D9-4A4C-AA8D-229A40755603",
    "name": "Javi Puado",
    "pseudonym": "Puado",
    "country_id": "75D85B44-2BDE-4DE7-9ED4-3F8B3297605E"
  }
}
```

**Resultat obtingut:**

- Codi HTTP: `200 OK`.
- S'ha retornat únicament l'artista amb la ID indicada.
- Les dades de l'artista són correctes.

```json
{
  "success": true,
  "code": 200,
  "data": {
    "id": "2441AEA9-31D9-4A4C-AA8D-229A40755603",
    "name": "Javi Puado",
    "pseudonym": "Puado",
    "country_id": "75D85B44-2BDE-4DE7-9ED4-3F8B3297605E"
  }
}
```

**RESULTAT CORRECTE**
