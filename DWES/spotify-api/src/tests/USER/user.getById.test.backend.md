# Prova get user by ID

**Descripció:** Comprovar que l'API obté un usuari concret mitjançant la seva ID.

**Petició a Insomnia:**

```http
GET http://localhost:3000/users/A1B10C44-8E67-4D4D-9A78-18F0F3C677B8
```

**Resultat esperat:**

- Codi HTTP: `200 OK`.
- La resposta conté l'usuari amb els camps `id`, `email` i `country`.

Exemple de resposta:

```json
{
  "id": "A1B10C44-8E67-4D4D-9A78-18F0F3C677B8",
  "email": "usuari2@gmail.com",
  "country": "Andorra"
}
```

**Resultat obtingut:**

- Codi HTTP: `200 OK`.
- S'ha retornat únicament l'usuari amb la ID indicada.
- Les dades de l'usuari i del seu país són correctes.

```json
{
  "id": "A1B10C44-8E67-4D4D-9A78-18F0F3C677B8",
  "email": "usuari2@gmail.com",
  "country": "Andorra"
}
```

**RESULTAT CORRECTE**
