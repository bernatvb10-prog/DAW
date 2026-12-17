# Prova delete user amb ID incorrecta

**Descripció:** Comprovar que l'API retorna un error quan s'intenta eliminar un usuari que no existeix.

**Petició a Insomnia:**

```http
DELETE http://localhost:3000/users/00000000-0000-0000-0000-000000000000
```

La UUID té un format vàlid, però no correspon a cap usuari de la taula `User`.

**Resultat esperat:**

- Codi HTTP: `404 Not Found`.
- El cos de la resposta conté el missatge `User not found`.
- No s'elimina cap usuari.

Exemple de resposta:

```json
{
  "message": "User not found"
}
```

**Resultat obtingut:**

- Codi HTTP: `404 Not Found`.
- L'API ha indicat que l'usuari no existeix.
- No s'ha eliminat cap usuari.

```json
{
  "message": "User not found"
}
```

**RESULTAT CORRECTE**
