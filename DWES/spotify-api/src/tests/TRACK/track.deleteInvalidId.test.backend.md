# Prova delete track amb ID incorrecta

**Descripció:** Comprovar que l'API retorna un error quan s'intenta eliminar una pista que no existeix.

**Petició a Insomnia:**

```http
DELETE http://localhost:3000/tracks/00000000-0000-0000-0000-000000000000
```

La UUID té un format vàlid, però no correspon a cap pista de la taula `Track`.

**Resultat esperat:**

- Codi HTTP: `404 Not Found`.
- El cos de la resposta conté el missatge `Track not found`.
- No s'elimina cap pista.

Exemple de resposta:

```json
{
  "message": "Track not found"
}
```

**Resultat obtingut:**

- Codi HTTP: `404 Not Found`.
- L'API ha indicat que la pista no existeix.
- No s'ha eliminat cap pista.

```json
{
  "message": "Track not found"
}
```

**RESULTAT CORRECTE**
