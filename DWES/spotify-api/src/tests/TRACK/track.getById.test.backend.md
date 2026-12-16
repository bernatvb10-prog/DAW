# Prova get track by ID

**Descripció:** Comprovar que l'API obté una pista concreta mitjançant la seva ID.

**Petició a Insomnia:**

```http
GET http://localhost:3000/tracks/E3CC0EA4-B307-46BC-8232-ED422E300552
```

**Resultat esperat:**

- Codi HTTP: `200 OK`.
- La resposta indica `success: true`.
- El camp `data` conté la pista sol·licitada amb els camps `id`, `title`, `artist_id`, `duration` i `artist`.

Exemple de resposta:

```json
{
  "success": true,
  "code": 200,
  "data": {
    "id": "F7682D45-EB7F-42D6-910B-1C01EB4671C9",
    "title": "Cançooooooooooo11111111",
    "artist_id": "AFFF0500-6864-499D-8C8A-B137ED156DCA",
    "duration": 98,
    "artist": "Roger Hinojo"
  }
}
```

**Resultat obtingut:**

- Codi HTTP: `200 OK`.
- S'ha retornat únicament la pista amb la ID indicada.
- Les dades de la pista i de l'artista associat són correctes.

```json
{
	"success": true,
	"code": 200,
	"data": {
		"id": "E3CC0EA4-B307-46BC-8232-ED422E300552",
		"title": "Canço",
		"artist_id": "2441AEA9-31D9-4A4C-AA8D-229A40755603",
		"duration": 99,
		"artist": "Javi Puado"
	}
}
```


**RESULTAT CORRECTE**
