# Prova put playlist

**Descripció:** Comprovar que l'API actualitza una playlist existent amb dades vàlides.

**Petició a Insomnia:**

```http
PUT http://localhost:3000/playlists/CD3B470B-5B6E-4E47-AE80-4D031AAE3793
Content-Type: application/json
```

Cos JSON:

```json
{
  "title": "La meva playlist actualitzada",
  "user": "95E30139-D7D4-4BBF-9293-495807DCD9CD"
}
```

La playlist indicada existeix i l'usuari `email@gmail.com` també existeix.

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
- La playlist s'ha actualitzat correctament.
- La resposta indica que s'ha actualitzat una fila.

```json
{
  "success": true,
  "code": 200,
  "data": 1
}
```

**RESULTAT CORRECTE**
