# Prova get track by ID incorrecta

**Descripció:** Comprovar que l'API retorna un error quan es sol·licita una pista amb una ID que no existeix.

**Petició a Insomnia:**

```http
GET http://localhost:3000/tracks/00000000-0000-0000-0000-000000000000
```

**Resultat esperat:**

- Codi HTTP: `404 Not Found`.
- La resposta conté `success: false`.
- El cos conté el missatge `Track not found`.

Exemple de resposta:

```json
{
  "message": "Track not found"
}
```

**Resultat obtingut:**

- Codi HTTP: `404 Not Found`.
- No s'ha retornat cap pista.
- S'ha retornat el missatge d'error esperat.

```json
{
	"message": "Track not found"
}
```


**RESULTAT CORRECTE**
