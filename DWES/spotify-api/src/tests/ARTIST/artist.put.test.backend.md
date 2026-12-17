# Prova put artist

**Descripció:** Comprovar que l'API actualitza un artista existent amb dades vàlides.

**Petició a Insomnia:**

```http
PUT http://localhost:3000/artists/2441AEA9-31D9-4A4C-AA8D-229A40755603
Content-Type: application/json
```

Cos JSON:

```json
{
  "artistName": "PuadoActualitzat",
  "realName": "Javi Puado",
  "country": "75D85B44-2BDE-4DE7-9ED4-3F8B3297605E"
}
```

L'ID correspon a l'artista existent `Javi Puado` i el país indicat és `Ireland`.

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
- L'artista s'ha actualitzat correctament.
- La resposta indica que s'ha actualitzat una fila.

```json
{
  "success": true,
  "code": 200,
  "data": 1
}
```

**RESULTAT CORRECTE**
