# 7. Afegir una cançó duplicada

**Descripció:** Comprovar el comportament quan la mateixa cançó s'afegeix dues vegades a una playlist.

**Comandament i navegació realitzats:**

1. Afegir una cançó a una playlist.
2. Tornar al reproductor.
3. Repetir `Afegir a playlist` amb la mateixa cançó i playlist.

**Resultat esperat:**

- El sistema informa que ja existeix o evita duplicar-la.
- No es crea una entrada duplicada si la API ho impedeix.

**Resultat obtingut:**

- El sistema ha evitat crear una entrada duplicada o ha informat que la relació ja existeix.
- La playlist conserva una sola referència a la cançó.

**Prova satisfactòria:** Sí.
