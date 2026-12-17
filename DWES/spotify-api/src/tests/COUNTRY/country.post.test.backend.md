# Prova post country

**Descripció:** Comprovar que l'API crea un país nou amb un nom vàlid.

**Petició a Insomnia:**

```http
POST http://localhost:3000/countries
Content-Type: application/json
```

Cos JSON:

```json
{
  "nom": "Testlandia"
}
```

**Resultat esperat:**

- Codi HTTP: `201 Created`.
- La resposta indica `success: true` i `code: 201`.
- El camp `data` és `1`, que indica que s'ha creat una fila.

Exemple de resposta:

```json
{
  "success": true,
  "code": 201,
  "data": 1
}
```

**Resultat obtingut:**

- Codi HTTP: `201 Created`.
- El país `Testlandia` s'ha creat correctament.
- La resposta indica que s'ha creat una fila.

```json
{
  "success": true,
  "code": 201,
  "data": 1
}
```

**RESULTAT CORRECTE**
