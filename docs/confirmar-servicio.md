# Cómo anunciar un servicio en vivo

Quien tenga permiso de escritura en el repositorio puede confirmar una transmisión pública de YouTube o Facebook. El aviso aparece para todos los visitantes. Una iglesia local también se ilumina en el mapa. La opción `central` anuncia una transmisión general sin atribuirla a una iglesia concreta.

1. Comprueba que el servicio está ocurriendo **ahora**, que el video se reproduce sin iniciar sesión y que la iglesia autoriza su difusión. Nunca pegues invitaciones privadas, enlaces de Zoom ni contraseñas. Los enlaces publicados quedan en el historial público de GitHub aunque el aviso caduque.
2. Abre la ficha de la iglesia y copia el identificador que sigue a `?iglesia=` en la dirección. Por ejemplo, para National City es `national-city`.
3. En [Confirmar servicio en vivo](https://github.com/jqrzzz/lldm/actions/workflows/confirm-service.yml), pulsa **Run workflow**. Elige la rama `main`, la acción `confirmar` y el identificador de la iglesia o `central`.
4. Pega el enlace directo. Marca la casilla de confirmación y pulsa **Run workflow**. Comprueba que la ejecución termine en verde y que el aviso aparezca en la aplicación. La actualización puede tardar uno o dos minutos.
5. **El aviso vence en 25 minutos.** Si el servicio continúa, compruébalo otra vez y repite el paso 3 con el mismo enlace antes de que caduque. Cuando termine, elige `finalizar` con el mismo identificador y deja el enlace vacío.

## Enlaces aceptados

- `https://www.youtube.com/watch?v=ABCDEFGHIJK`
- `https://www.youtube.com/live/ABCDEFGHIJK`
- `https://youtu.be/ABCDEFGHIJK`
- `https://www.facebook.com/Pagina/videos/1234567890/`

Usa el enlace del video, sin parámetros adicionales ni códigos para compartir. Cada iglesia admite una confirmación a la vez. Las grabaciones conocidas y los enlaces que pertenezcan a otra confirmación activa se rechazan.

## Para administración

El flujo utiliza el token temporal de GitHub Actions con lectura de ejecuciones y escritura de contenido. Solo acepta nuevas ejecuciones manuales de `main` de menos de cinco minutos. Si la ejecución falla o queda en espera demasiado tiempo, verifica el servicio y crea otra ejecución. Los permisos del repositorio deben permitir actualizar la etiqueta ligera `mi-iglesia-en-vivo`. Reserva esta etiqueta para el flujo. Apunta a un historial de datos independiente que solo contiene `servicios.json`. No se modifica la rama de la aplicación.

Las implementaciones de vista previa y producción de Vercel de `jqrzzz/lldm` necesitan las variables de sistema de Vercel habilitadas y acceso de lectura al archivo público. El servidor consulta el archivo en intervalos de 30 segundos cuando recibe solicitudes y descarta los avisos vencidos. El aviso depende de la verificación humana. Si la transmisión se interrumpe, puede seguir apareciendo hasta que se retire el aviso o caduque. Las [notificaciones en segundo plano](alerts.md) requieren configuración adicional.
