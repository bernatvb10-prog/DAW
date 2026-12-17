# Prova put playlist amb dades no vàlides

**Descripció:** Comprovar que l'API rebutja l'actualització d'una playlist quan les dades no són vàlides.

**Petició a Insomnia:**

```http
PUT http://localhost:3000/playlists/CD3B470B-5B6E-4E47-AE80-4D031AAE3793
Content-Type: application/json
```

Cos JSON:

```json
{
  "title": "",
  "user": "95E30139-D7D4-4BBF-9293-495807DCD9CD"
}
```

La playlist indicada i l'usuari `email@gmail.com` existeixen, però el títol és buit i no és vàlid.

**Resultat esperat:**

- Codi HTTP: `400 Bad Request`.
- El cos de la resposta conté el missatge `Invalid data`.
- La playlist no s'actualitza.

Exemple de resposta:

```json
{
  "message": "Invalid data"
}
```

**Resultat obtingut:**

- Codi HTTP: `400 Bad Request`.
- L'API ha rebutjat les dades no vàlides.
- La playlist no s'ha actualitzat.

```json
{
  "message": "Invalid data"
}
```

**RESULTAT CORRECTE**
