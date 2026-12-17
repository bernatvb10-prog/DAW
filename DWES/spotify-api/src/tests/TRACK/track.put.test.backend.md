# Prova put track

**Descripció:** Comprovar que l'API actualitza una pista existent amb dades vàlides.

**Petició a Insomnia:**

```http
PUT http://localhost:3000/tracks/E3CC0EA4-B307-46BC-8232-ED422E300552
Content-Type: application/json
```

Cos JSON:

```json
{
  "title": "Canço actualitzada",
  "artist": "2441AEA9-31D9-4A4C-AA8D-229A40755603",
  "duration": 120
}
```

La pista indicada existeix i l'artista `Javi Puado` també existeix.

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
- La pista s'ha actualitzat correctament.
- La resposta indica que s'ha actualitzat una fila.

```json
{
  "success": true,
  "code": 200,
  "data": 1
}
```

**RESULTAT CORRECTE**
