# 2. Validar el nom d'una playlist

**Descripció:** Comprovar que no es pot crear una playlist sense nom.

**Comandament i navegació realitzats:**

1. Entrar a **Usuari Autenticat**.
2. Obrir **Llistes de reproducció**.
3. Prémer `Afegir`.
4. Deixar el camp `Títol` buit.
5. Prémer `Desa`.
6. Repetir el pas amb només espais.

**Resultat esperat:**

- El formulari no crea la playlist.
- S'indica el camp buit o no permet l'enviament.

**Resultat obtingut:**

- El formulari no ha creat una playlist amb el camp buit.
- El camp `Títol` impedeix l'enviament quan no conté un nom vàlid.
- Tampoc s'ha creat cap playlist després d'introduir només espais.

**Prova satisfactòria:** Sí.
