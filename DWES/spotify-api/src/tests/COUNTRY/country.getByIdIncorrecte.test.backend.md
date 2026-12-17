# Prova get country by ID incorrecta

**Descripció:** Comprovar que l'API retorna un error quan se sol·licita un país amb una ID que no existeix.

**Petició a Insomnia:**

```http
GET http://localhost:3000/countries/00000000-0000-0000-0000-000000000000
```

La UUID té un format vàlid, però no correspon a cap país de la taula `Country`.

**Resultat esperat:**

- Codi HTTP: `404 Not Found`.
- El cos de la resposta conté el missatge `Country not found`.
- No es retorna cap país.

Exemple de resposta:

```json
{
  "message": "Country not found"
}
```

**Resultat obtingut:**

- Codi HTTP: `404 Not Found`.
- L'API ha indicat que el país no existeix.
- No s'ha retornat cap país.

```json
{
  "message": "Country not found"
}
```

**RESULTAT CORRECTE**
