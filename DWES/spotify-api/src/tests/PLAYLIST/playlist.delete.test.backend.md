# Prova delete playlist amb ID correcta

**Descripció:** Comprovar que l'API elimina una playlist existent mitjançant la seva ID.

**Petició a Insomnia:**

```http
DELETE http://localhost:3000/playlists/EE24EE4A-5304-4707-A7E1-799FB39D8171
```

La ID correspon a la playlist existent `Segona playlist`.

**Resultat esperat:**

- Codi HTTP: `204 No Content`.
- La resposta no té cos.
- La playlist s'elimina correctament.

**Resultat obtingut:**

- Codi HTTP: `204 No Content`.
- La playlist s'ha eliminat correctament.
- La playlist ja no apareix a `GET /playlists`.

**RESULTAT CORRECTE**
