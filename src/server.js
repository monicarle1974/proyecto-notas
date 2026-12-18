const http = require('http');
const { media, aprobado, calificacion } = require('./notas');

const PORT = process.env.PORT || 3000;

// Escribe una línea de log con fecha/hora. Se silencia en los tests (Jest define NODE_ENV=test).
function log(mensaje, datos) {
  if (process.env.NODE_ENV === 'test') return;
  const hora = new Date().toISOString();
  const extra = datos !== undefined ? ' ' + JSON.stringify(datos) : '';
  console.log(`[${hora}] ${mensaje}${extra}`);
}

function responder(res, estado, datos) {
  res.writeHead(estado, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(datos));
}

// Convierte un texto en número. Solo acepta enteros o decimales con punto (7, 6.5).
// Cualquier otra cosa (vacío, letras, negativos...) devuelve NaN y la validación la rechaza.
function leerNumero(texto) {
  const limpio = (texto || '').trim();
  return /^\d+(\.\d+)?$/.test(limpio) ? Number(limpio) : NaN;
}

const server = http.createServer((req, res) => {
  if (req.method !== 'GET') {
    log(`${req.method} ${req.url} -> 405 método no permitido`);
    return responder(res, 405, { error: 'Método no permitido' });
  }

  const url = new URL(req.url, 'http://localhost');

  try {
    if (url.pathname === '/media') {
      const texto = (url.searchParams.get('notas') || '').trim();
      log('Llamada a media()', { notas: texto || '(sin parámetro)' });

      const notas = texto === '' ? [] : texto.split(',').map(leerNumero);
      const resultado = media(notas);
      const estaAprobado = aprobado(resultado);

      log('Resultado media()', { media: resultado, aprobado: estaAprobado });
      return responder(res, 200, { media: resultado, aprobado: estaAprobado });
    }

    if (url.pathname === '/calificacion') {
      const parametro = url.searchParams.get('nota');
      log('Llamada a calificacion()', { nota: parametro ?? '(sin parámetro)' });

      const nota = leerNumero(parametro);
      const resultado = calificacion(nota);

      log('Resultado calificacion()', { nota, calificacion: resultado });
      return responder(res, 200, { nota, calificacion: resultado });
    }

    if (url.pathname === '/') {
      log('Llamada a / (inicio)');
      return responder(res, 200, { mensaje: 'API de notas CESA7000' });
    }

    log(`Ruta no encontrada: ${url.pathname}`);
    return responder(res, 404, { error: 'Ruta no encontrada' });
  } catch (error) {
    log(`Error en ${url.pathname}: ${error.message}`, Object.fromEntries(url.searchParams));
    return responder(res, 400, { error: error.message });
  }
});

if (require.main === module) {
  server.listen(PORT, () => console.log(`Escuchando en el puerto ${PORT}`));
}

module.exports = server;