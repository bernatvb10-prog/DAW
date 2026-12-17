# Prova delete artist amb ID incorrecte

**Descripció:** Comprovar que l'API retorna un error quan s'intenta eliminar un artista que no existeix.

**Petició a Insomnia:**

```http
DELETE http://localhost:3000/artists/00000000-0000-0000-0000-000000000000
```

La UUID té un format vàlid, però no correspon a cap artista de la taula `Artist`.

**Resultat esperat:**

- Codi HTTP: `404 Not Found`.
- El cos de la resposta conté el missatge `Artist not found`.
- No s'elimina cap artista.

Exemple de resposta:

```json
{
  "message": "Artist not found"
}
```

**Resultat obtingut:**

- Codi HTTP: `404 Not Found`.
- L'API ha indicat que l'artista no existeix.
- No s'ha eliminat cap artista.

```json
{
  "message": "Artist not found"
}
```

**RESULTAT CORRECTE**
