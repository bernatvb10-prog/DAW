# Prova delete track amb ID correcte

**Descripció:** Comprovar que l'API elimina una pista existent mitjançant la seva ID.

**Petició a Insomnia:**

```http
DELETE http://localhost:3000/tracks/37BFC66F-FB39-4071-8B27-73F882ED73F6
```

La ID correspon a la pista existent `testtrack`.

**Resultat esperat:**

- Codi HTTP: `204 No Content`.
- La resposta no té cos.
- La pista s'elimina correctament.

**Resultat obtingut:**

- Codi HTTP: `204 No Content`.
- La resposta no té cos.
- La pista `testtrack` ja no apareix entre les pistes.

**RESULTAT CORRECTE**
