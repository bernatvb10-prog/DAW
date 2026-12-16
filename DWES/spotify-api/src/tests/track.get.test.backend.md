# Prova get tracks

**Descripció:** Comprovar que l'API obté totes les pistes

**Petició a Insomnia:**

```http
GET http://localhost:3000/tracks
```

**Resultat esperat:**

- Codi HTTP: `200 OK`.
- El cos de la resposta és una matriu amb les pistes.
- Cada pista conté almenys els camps `id`, `title`, `artist` i `duration`.

Exemple de resposta:

```json
[
  {
    "id": "3456-ABDL-CD21-EF12",
    "title": "Rattle and hum",
    "artist_id": "2441AEA9-31D9-4A4C-AA8D-229A40755603",
    "artist": "U2",
    "duration": 90
  }
]
```

**Resultat obtinguit:**

```json
[
	{
		"id": "07D4CCAC-02B8-48E6-9CAE-AFEAF76048C6",
		"title": "Nova canço1",
		"artist_id": "2441AEA9-31D9-4A4C-AA8D-229A40755603",
		"duration": 240,
		"artist": "Javi Puado"
	},
	{
		"id": "E3CC0EA4-B307-46BC-8232-ED422E300552",
		"title": "Canço",
		"artist_id": "2441AEA9-31D9-4A4C-AA8D-229A40755603",
		"duration": 99,
		"artist": "Javi Puado"
	},
	{
		"id": "70334F1A-E4FC-4244-8481-FD6772C30106",
		"title": "Prova",
		"artist_id": "9EEC2E62-F0DD-416C-B6E0-637EAD1E61E7",
		"duration": 1,
		"artist": "Leandro Cabrera"
	},
	{
		"id": "F7682D45-EB7F-42D6-910B-1C01EB4671C9",
		"title": "Cançooooooooooo11111111",
		"artist_id": "AFFF0500-6864-499D-8C8A-B137ED156DCA",
		"duration": 98,
		"artist": "Roger Hinojo"
	},
	{
		"id": "B8038474-5AF4-44B3-B131-3466FE80BF87",
		"title": "Sunday bloody sunday",
		"artist_id": "AFFF0500-6864-499D-8C8A-B137ED156DCA",
		"duration": 212,
		"artist": "Roger Hinojo"
	}
]
```
- `200 OK`
- `Es mostren tots els tracks correctament`


**RESULTAT CORRECTE**