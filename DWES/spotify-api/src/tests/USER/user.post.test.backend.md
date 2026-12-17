# Prova post user

**Descripció:** Comprovar que l'API crea un usuari nou amb dades vàlides.

**Petició a Insomnia:**

```http
POST http://localhost:3000/users
Content-Type: application/json
```

Cos JSON:

```json
{
  "email": "usuari.prova@gmail.com",
  "country": "Ireland"
}
```

El país `Ireland` existeix a la base de dades.

**Resultat esperat:**

- Codi HTTP: `201 Created`.
- La resposta indica `success: true` i `code: 201`.
- El camp `data` és `1`, que indica que s'ha creat una fila.

Exemple de resposta:

```json
{
  "success": true,
  "code": 201,
  "data": 1
}
```

**Resultat obtingut:**

- Codi HTTP: `201 Created`.
- L'usuari s'ha creat correctament.
- La resposta indica que s'ha creat una fila.

```json
{
  "success": true,
  "code": 201,
  "data": 1
}
```

**RESULTAT CORRECTE**
