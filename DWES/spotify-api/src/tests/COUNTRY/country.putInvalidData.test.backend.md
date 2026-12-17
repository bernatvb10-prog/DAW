# Prova put country amb dades no vàlides

**Descripció:** Comprovar que l'API rebutja l'actualització d'un país quan el nom és invàlid.

**Petició a Insomnia:**

```http
PUT http://localhost:3000/countries/75D85B44-2BDE-4DE7-9ED4-3F8B3297605E
Content-Type: application/json
```

Cos JSON:

```json
{
  "nom": ""
}
```

La ID correspon a un país existent, però el camp `nom` és buit i no és vàlid.

**Resultat esperat:**

- Codi HTTP: `400 Bad Request`.
- El cos de la resposta conté el missatge `Invalid data`.
- El país no s'actualitza.

Exemple de resposta:

```json
{
  "message": "Invalid data"
}
```

**Resultat obtingut:**

- Codi HTTP: `400 Bad Request`.
- L'API ha rebutjat el nom buit.
- El país no s'ha actualitzat.

```json
{
  "message": "Invalid data"
}
```

**RESULTAT CORRECTE**
