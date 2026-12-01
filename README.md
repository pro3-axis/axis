# Axis · Sprint 3

Webapp de Proyectos III con Node.js, TypeScript y Vite. La agenda, Axel y el correo simulado funcionan en el navegador. El MVP funciona en modo demostración: los cambios se mantienen solo durante la sesión de la página y se descartan al recargar.

## Arrancar

Requiere Node.js 22.12 o superior.

```sh
npm ci
npm run dev
```

`npm run build` comprueba los tipos y genera el sitio en `dist/`. `npm run preview` sirve esa compilación.

## Demo

La agenda arranca en la fecha local actual. «Hoy» vuelve a esa fecha. Cada recarga restaura toda la agenda, las tareas, el correo pendiente, los avisos, las prioridades y la conversación de Axel a su estado inicial. Las fechas de ejemplo se regeneran respecto al día actual. Se ignoran los datos locales de las versiones anteriores.

1. Crea un evento con Axel: «Tutoría mañana a las 17:00». Confirma el horario o usa un hueco alternativo futuro.
2. En Tareas, despliega los grupos y completa subtareas. Reserva una sesión y comprueba cuánto trabajo sigue sin reservar.
3. En Correo, revisa las propuestas de eventos y tareas.
4. Edita las prioridades desde Mis calendarios; los horarios bloqueados no se mueven.

Axel admite «hoy», «mañana», «pasado mañana», días de la semana y fechas explícitas desde la fecha real. Si no indicas fecha, una creación usa el día seleccionado. Al mover un evento sin indicar fecha, conserva su día original. Los horarios propuestos no pueden estar en el pasado. Las sesiones de tareas respetan su fecha límite (si ya venció, se puede planificar hoy).

Puedes mover cualquier evento de la agenda desde Axel. Prueba «Cambia la reunión de prácticas a las 12:30» para mantener el día, o «Mueve la reunión de prácticas al viernes a las 12:30» para cambiar el día. Si solo indicas una hora de inicio se conserva la duración. Axel pide que elijas si hay varios eventos con el mismo nombre y comprueba el nuevo horario antes de que confirmes el cambio.

## Planificación de tareas

El árbol distingue trabajo pendiente estimado, minutos reservados antes de la entrega y minutos aún sin reservar. Una reserva no completa una tarea. Axel propone sesiones adicionales hasta cubrir el trabajo pendiente. Las tareas padre se recalculan tras completar, añadir, mover o eliminar subtareas, incluso con grupos intermedios. Al eliminar un árbol se pide confirmación; al completar una tarea se puede liberar sus sesiones futuras.

Pruebas de lógica: `npm test`.
