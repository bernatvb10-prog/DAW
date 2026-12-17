# Prova delete artist amb ID correcta

**Descripció:** Comprovar que l'API elimina un artista existent mitjançant la seva ID.

**Petició a Insomnia:**

```http
DELETE http://localhost:3000/artists/F2C37E41-D23C-435E-A0F0-88B48943A74A
```

La ID correspon a l'artista existent `Urko Gonzalez De Zarate`


**Resultat esperat:**

- Codi HTTP: `204 No Content`.
- La resposta no té cos.
- L'artista s'elimina correctament.

**Resultat obtingut:**

- Codi HTTP: `204 No Content`.
- L'artista s'ha eliminat correctament.
- L'artista ja no apareix a la resposta de `GET /artists`.

**RESULTAT CORRECTE**
