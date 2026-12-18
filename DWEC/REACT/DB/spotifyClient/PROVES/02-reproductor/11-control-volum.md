# 11. Controlar el volum

**Descripció:** Comprovar que els botons de volum respecten els límits entre 0 i 100.

**Comandament i navegació realitzats:**

1. Entrar al reproductor.
2. Prémer diverses vegades `-` fins al límit.
3. Prémer diverses vegades `+` fins al límit.

**Resultat esperat:**

- El volum no baixa de 0.
- El volum no puja de 100.
- El valor visible correspon a l'estat real.

**Resultat obtingut:**

- El volum ha arribat a 0 sense continuar disminuint.
- El volum ha arribat a 100 sense superar aquest límit.
- El valor visible s'ha actualitzat correctament.

**Prova satisfactòria:** Sí.
