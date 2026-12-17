# Prova post artist

**Descripció:** Comprovar que l'API crea un artista nou amb dades vàlides.

**Petició a Insomnia:**

```http
POST http://localhost:3000/artists
Content-Type: application/json
```

Cos JSON:

```json
{
  "artistName": "ArtistaProva",
  "realName": "Artista de prova",
  "country": "75D85B44-2BDE-4DE7-9ED4-3F8B3297605E"
}
```

El camp `country` correspon a l'ID del país `Ireland`, existent a la base de dades.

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
- L'artista s'ha creat correctament.
- La resposta indica que s'ha creat una fila.

```json
{
  "success": true,
  "code": 201,
  "data": 1
}
```

**RESULTAT CORRECTE**
