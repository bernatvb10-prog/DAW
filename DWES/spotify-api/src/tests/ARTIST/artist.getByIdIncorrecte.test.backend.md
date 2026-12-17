# Prova get artist by ID incorrecta

**Descripció:** Comprovar que l'API retorna un error quan se sol·licita un artista amb una ID que no existeix.

**Petició a Insomnia:**

```http
GET http://localhost:3000/artists/00000000-0000-0000-0000-000000000000
```

La UUID té un format vàlid, però no correspon a cap artista de la taula `Artist`.

**Resultat esperat:**

- Codi HTTP: `404 Not Found`.
- El cos de la resposta conté el missatge `Artist not found`.
- No es retorna cap artista.

Exemple de resposta:

```json
{
  "message": "Artist not found"
}
```

**Resultat obtingut:**

- Codi HTTP: `404 Not Found`.
- L'API ha indicat que l'artista no existeix.
- No s'ha retornat cap artista.

```json
{
  "message": "Artist not found"
}
```

**RESULTAT CORRECTE**
