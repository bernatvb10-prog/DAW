# Prova put country

**Descripció:** Comprovar que l'API actualitza el nom d'un país existent.

**Petició a Insomnia:**

```http
PUT http://localhost:3000/countries/75D85B44-2BDE-4DE7-9ED4-3F8B3297605E
Content-Type: application/json
```

Cos JSON:

```json
{
  "nom": "Ireland actualitzat"
}
```

La ID correspon al país existent `Ireland`.

**Resultat esperat:**

- Codi HTTP: `200 OK`.
- La resposta indica `success: true` i `code: 200`.
- El camp `data` és `1`, que indica que s'ha actualitzat una fila.

Exemple de resposta:

```json
{
  "success": true,
  "code": 200,
  "data": 1
}
```

**Resultat obtingut:**

- Codi HTTP: `200 OK`.
- El nom del país s'ha actualitzat correctament.
- La resposta indica que s'ha actualitzat una fila.

```json
{
  "success": true,
  "code": 200,
  "data": 1
}
```

**RESULTAT CORRECTE**
