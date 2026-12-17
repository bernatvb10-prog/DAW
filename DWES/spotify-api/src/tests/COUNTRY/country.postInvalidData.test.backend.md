# Prova post country amb dades no vàlides

**Descripció:** Comprovar que l'API rebutja la creació d'un país quan falta un nom vàlid.

**Petició a Insomnia:**

```http
POST http://localhost:3000/countries
Content-Type: application/json
```

Cos JSON:

```json
{
  "nom": ""
}
```

**Resultat esperat:**

- Codi HTTP: `400 Bad Request`.
- El cos de la resposta conté el missatge `Invalid data`.
- No es crea cap país.

Exemple de resposta:

```json
{
  "message": "Invalid data"
}
```

**Resultat obtingut:**

- Codi HTTP: `400 Bad Request`.
- L'API ha rebutjat el nom buit.
- No s'ha creat cap país.

```json
{
  "message": "Invalid data"
}
```

**RESULTAT CORRECTE**
