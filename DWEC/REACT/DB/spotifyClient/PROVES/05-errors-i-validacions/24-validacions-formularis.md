# 24. Validar formularis amb dades buides

**Descripció:** Comprovar que els formularis no permeten dades obligatòries buides o incorrectes.

**Comandament i navegació realitzats:**

1. Intentar crear una playlist sense títol.
2. Intentar crear una cançó sense títol, duració o artista.
3. Intentar crear un artista sense nom artístic, nom real o país.
4. Prémer els botons `Desa` després de cada intent.

**Resultat esperat:**

- Els camps requerits impedixen l'enviament o mostren validació.
- No es creen registres buits.
- No es mostra una confirmació d'èxit falsa.

**Resultat obtingut:**

- Els formularis han impedit l'enviament quan els camps requerits estan buits.
- No s'ha creat cap playlist, cançó o artista amb dades obligatòries incompletes.
- No s'ha mostrada cap confirmació de desament incorrecte.

**Prova satisfactòria:** Sí.
