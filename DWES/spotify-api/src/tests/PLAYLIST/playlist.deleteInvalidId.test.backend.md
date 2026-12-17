# Prova delete playlist amb ID incorrecta

**Descripció:** Comprovar que l'API retorna un error quan s'intenta eliminar una playlist que no existeix.

**Petició a Insomnia:**

```http
DELETE http://localhost:3000/playlists/00000000-0000-0000-0000-000000000000
```

La UUID té un format vàlid, però no correspon a cap playlist de la taula `Playlist`.

**Resultat esperat:**

- Codi HTTP: `404 Not Found`.
- El cos de la resposta conté el missatge `Playlist not found`.
- No s'elimina cap playlist.

Exemple de resposta:

```json
{
  "message": "Playlist not found"
}
```

**Resultat obtingut:**

- Codi HTTP: `404 Not Found`.
- L'API ha indicat que la playlist no existeix.
- No s'ha eliminat cap playlist.

```json
{
  "message": "Playlist not found"
}
```

**RESULTAT CORRECTE**
