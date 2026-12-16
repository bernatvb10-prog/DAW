# Prova post track

**Descripció:** Comprovar que l'API crea una pista nova amb les dades vàlides.

**Petició a Insomnia:**

```http
POST http://localhost:3000/tracks
Content-Type: application/json
```

Cos JSON:

```json
{
  "title": "Track de prova",
  "artist": "2441AEA9-31D9-4A4C-AA8D-229A40755603",
  "duration": 180
}
```

El camp `artist` ha de contenir l'ID d'un artista existent.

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
- La resposta indica `success: true` i `code: 201`.
- El camp `data` és `1`, que indica que s'ha creat una fila.

```json
{
    "title": "testtrack",
    "artist": "2441AEA9-31D9-4A4C-AA8D-229A40755603",
    "duration": 111
}
```

```json
{
	"success": true,
	"code": 201,
	"data": 1
}
```

**RESULTAT CORRECTE**
