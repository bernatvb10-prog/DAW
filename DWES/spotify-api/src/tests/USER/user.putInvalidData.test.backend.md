# Prova put user amb dades no vàlides

**Descripció:** Comprovar que l'API rebutja l'actualització d'un usuari quan el país indicat no existeix.

**Petició a Insomnia:**

```http
PUT http://localhost:3000/users/A1B10C44-8E67-4D4D-9A78-18F0F3C677B8
Content-Type: application/json
```

Cos JSON:

```json
{
  "email": "usuari2@gmail.com",
  "country": "Narnia"
}
```

L'ID correspon a un usuari existent, però `Narnia` no existeix a la taula `Country`.

**Resultat esperat:**

- Codi HTTP: `400 Bad Request`.
- El cos de la resposta conté el missatge `Invalid data`.
- L'usuari no s'actualitza.

Exemple de resposta:

```json
{
  "message": "Invalid data"
}
```

**Resultat obtingut:**

- Codi HTTP: `400 Bad Request`.
- L'API ha rebutjat el país inexistent.
- L'usuari no s'ha actualitzat.

```json
{
  "message": "Invalid data"
}
```

**RESULTAT CORRECTE**
