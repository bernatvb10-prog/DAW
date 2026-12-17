# Prova get country by ID

**Descripció:** Comprovar que l'API obté un país concret mitjançant la seva ID.

**Petició a Insomnia:**

```http
GET http://localhost:3000/countries/75D85B44-2BDE-4DE7-9ED4-3F8B3297605E
```

**Resultat esperat:**

- Codi HTTP: `200 OK`.
- La resposta conté el país amb els camps `id` i `nom`.

Exemple de resposta:

```json
{
  "id": "75D85B44-2BDE-4DE7-9ED4-3F8B3297605E",
  "nom": "Ireland"
}
```

**Resultat obtingut:**

- Codi HTTP: `200 OK`.
- S'ha retornat únicament el país amb la ID indicada.
- Les dades del país són correctes.

```json
{
  "id": "75D85B44-2BDE-4DE7-9ED4-3F8B3297605E",
  "nom": "Ireland"
}
```

**RESULTAT CORRECTE**
