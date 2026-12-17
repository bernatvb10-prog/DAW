# Prova post artist amb dades no vàlides

**Descripció:** Comprovar que l'API rebutja la creació d'un artista quan falta un camp obligatori.

**Petició a Insomnia:**

```http
POST http://localhost:3000/artists
Content-Type: application/json
```

Cos JSON:

```json
{
  "artistName": "ArtistaProva",
  "country": "75D85B44-2BDE-4DE7-9ED4-3F8B3297605E"
}
```

Falta el camp obligatori `realName`. L'ID de país indicat correspon a `Ireland`, que existeix a la base de dades.

**Resultat esperat:**

- Codi HTTP: `400 Bad Request`.
- El cos de la resposta conté el missatge `Invalid data`.
- No es crea cap artista.

Exemple de resposta:

```json
{
  "message": "Invalid data"
}
```

**Resultat obtingut:**

- Codi HTTP: `400 Bad Request`.
- L'API ha rebutjat les dades no vàlides.
- No s'ha creat cap artista.

```json
{
  "message": "Invalid data"
}
```

**RESULTAT CORRECTE**
