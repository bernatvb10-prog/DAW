# Prova get artists

**Descripció:** Comprovar que l'API obté tots els artistes de la base de dades.

**Petició a Insomnia:**

```http
GET http://localhost:3000/artists
```

**Resultat esperat:**

- Codi HTTP: `200 OK`.
- El cos de la resposta és una matriu d'artistes.
- Cada artista conté els camps `id`, `name`, `pseudonym` i `country_id`.

Exemple de resposta:

```json
[
  {
    "id": "2441AEA9-31D9-4A4C-AA8D-229A40755603",
    "name": "Javi Puado",
    "pseudonym": "Puado",
    "country_id": "75D85B44-2BDE-4DE7-9ED4-3F8B3297605E"
  }
]
```

**Resultat obtingut:**

- Codi HTTP: `200 OK`.
- Es mostren tots els artistes de la taula correctament.

```json
[
  {
    "id": "2441AEA9-31D9-4A4C-AA8D-229A40755603",
    "name": "Javi Puado",
    "pseudonym": "Puado",
    "country_id": "75D85B44-2BDE-4DE7-9ED4-3F8B3297605E"
  },
  {
    "id": "9EEC2E62-F0DD-416C-B6E0-637EAD1E61E7",
    "name": "Leandro Cabrera",
    "pseudonym": "Cabrera",
    "country_id": "20B53F02-76BB-4256-A064-FC152CA4D2F8"
  },
  {
    "id": "F2C37E41-D23C-435E-A0F0-88B48943A74A",
    "name": "Urko Gonzalez De Zarate",
    "pseudonym": "Urko",
    "country_id": "75D85B44-2BDE-4DE7-9ED4-3F8B3297605E"
  },
  {
    "id": "AFFF0500-6864-499D-8C8A-B137ED156DCA",
    "name": "Roger Hinojo",
    "pseudonym": "Hinojo",
    "country_id": "75D85B44-2BDE-4DE7-9ED4-3F8B3297605E"
  }
]
```

**RESULTAT CORRECTE**
