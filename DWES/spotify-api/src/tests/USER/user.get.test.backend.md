# Prova get users

**Descripció:** Comprovar que l'API obté tots els usuaris amb el nom del seu país.

**Petició a Insomnia:**

```http
GET http://localhost:3000/users
```

**Resultat esperat:**

- Codi HTTP: `200 OK`.
- El cos de la resposta és una matriu d'usuaris.
- Cada usuari conté els camps `id`, `email` i `country`.

Exemple de resposta:

```json
[
  {
    "id": "A1B10C44-8E67-4D4D-9A78-18F0F3C677B8",
    "email": "usuari2@gmail.com",
    "country": "Andorra"
  }
]
```

**Resultat obtingut:**

- Codi HTTP: `200 OK`.
- Es mostren tots els usuaris i els seus països correctament.

```json
[
  {
    "id": "A1B10C44-8E67-4D4D-9A78-18F0F3C677B8",
    "email": "usuari2@gmail.com",
    "country": "Andorra"
  },
  {
    "id": "95E30139-D7D4-4BBF-9293-495807DCD9CD",
    "email": "email@gmail.com",
    "country": "Ireland"
  }
]
```

**RESULTAT CORRECTE**
