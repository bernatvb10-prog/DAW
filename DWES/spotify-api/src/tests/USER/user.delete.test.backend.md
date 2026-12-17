# Prova delete user amb ID correcta

**Descripció:** Comprovar que l'API elimina un usuari existent sense playlists ni historial associats.

L'usuari de prova existeix a la base de dades amb aquestes dades:

```json
{
  "id": "8C94D4DA-780F-4FBC-93D2-7D55A9921201",
  "email": "usuari.delete.prova@gmail.com",
  "country": "Ireland"
}
```

**Petició a Insomnia:**

```http
DELETE http://localhost:3000/users/8C94D4DA-780F-4FBC-93D2-7D55A9921201
```

**Resultat esperat:**

- Codi HTTP: `204 No Content`.
- La resposta no té cos.
- L'usuari de prova s'elimina correctament.

**Resultat obtingut:**

- Codi HTTP: `204 No Content`.
- L'usuari de prova s'ha eliminat correctament.
- L'usuari ja no apareix a `GET /users`.

**RESULTAT CORRECTE**
