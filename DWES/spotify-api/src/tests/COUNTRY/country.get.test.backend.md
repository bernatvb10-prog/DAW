# Prova get countries

**Descripció:** Comprovar que l'API obté tots els països de la base de dades.

**Petició a Insomnia:**

```http
GET http://localhost:3000/countries
```

**Resultat esperat:**

- Codi HTTP: `200 OK`.
- El cos de la resposta és una matriu de països.
- Cada país conté els camps `id` i `nom`.

Exemple de resposta:

```json
[
  {
    "id": "75D85B44-2BDE-4DE7-9ED4-3F8B3297605E",
    "nom": "Ireland"
  }
]
```

**Resultat obtingut:**

- Codi HTTP: `200 OK`.
- Es mostren tots els països correctament.

```json
[
  {
    "id": "75D85B44-2BDE-4DE7-9ED4-3F8B3297605E",
    "nom": "Ireland"
  },
  {
    "id": "20B53F02-76BB-4256-A064-FC152CA4D2F8",
    "nom": "Andorra"
  }
]
```

**RESULTAT CORRECTE**
