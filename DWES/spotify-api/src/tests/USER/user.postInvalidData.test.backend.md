# Prova post user amb dades no vàlides

**Descripció:** Comprovar que l'API rebutja la creació d'un usuari quan el país indicat no existeix.

**Petició a Insomnia:**

```http
POST http://localhost:3000/users
Content-Type: application/json
```

Cos JSON:

```json
{
  "email": "usuari.invalid@gmail.com",
  "country": "Narnia"
}
```

El correu té un format vàlid, però `Narnia` no existeix a la taula `Country`.

**Resultat esperat:**

- Codi HTTP: `400 Bad Request`.
- El cos de la resposta conté el missatge `Invalid data`.
- No es crea cap usuari.

Exemple de resposta:

```json
{
  "message": "Invalid data"
}
```

**Resultat obtingut:**

- Codi HTTP: `400 Bad Request`.
- L'API ha rebutjat el país inexistent.
- No s'ha creat cap usuari.

```json
{
  "message": "Invalid data"
}
```

**RESULTAT CORRECTE**
