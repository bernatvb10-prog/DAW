# Prova put user

**Descripció:** Comprovar que l'API actualitza un usuari existent amb dades vàlides.

**Petició a Insomnia:**

```http
PUT http://localhost:3000/users/A1B10C44-8E67-4D4D-9A78-18F0F3C677B8
Content-Type: application/json
```

Cos JSON:

```json
{
  "email": "usuari2.actualitzat@gmail.com",
  "country": "Ireland"
}
```

La ID correspon a l'usuari existent `usuari2@gmail.com` i el país `Ireland` existeix a la base de dades.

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
- L'usuari s'ha actualitzat correctament.
- La resposta indica que s'ha actualitzat una fila.

```json
{
  "success": true,
  "code": 200,
  "data": 1
}
```

**RESULTAT CORRECTE**
