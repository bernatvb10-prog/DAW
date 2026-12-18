# 23. Provar la pàgina amb l'API apagada

**Descripció:** Comprovar el comportament del client quan el backend no està disponible.

**Comandament i navegació realitzats:**

1. Aturar l'API o desactivar la connexió al backend.
2. Entrar a totes les seccions principals:
   - Reproductor.
   - Historial.
   - Llistes de reproducció.
   - Gestió de cançons.
   - Gestió d'artistes.
   - Gestió d'usuaris.
   - Gestió d'historial.

**Resultat esperat:**

- Les pàgines no es bloquegen.
- S'informen missatges d'error o estats buits adequats.
- No es mostra informació falsa com si s'hagués desat correctament.

**Resultat obtingut:**

- Les pàgines han gestionat correctament la falta de connexió.
- S'han mostrat missatges d'error o estats buits, sense blocar l'aplicació.
- No s'ha presentat cap acció de desament com a correcta quan l'API no responia.

**Prova satisfactòria:** Sí.
