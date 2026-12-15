const { media, aprobado, calificacion } = require('../src/notas');

test('calcula la media de varias notas', () => {
  expect(media([5, 7, 9])).toBe(7);
});

test('un 4,9 no es un aprobado', () => {
  expect(aprobado(4.9)).toBe(false);
});

test('un 7,5 es un notable', () => {
  expect(calificacion(7.5)).toBe('Notable');
});

// TEST PARA MEDIA

test('calcula la media de una sola nota', () => {
  expect(media([8])).toBe(8);
});

test('calcula la media de dos notas', () => {
  expect(media([6, 8])).toBe(7);
});

test('redondea la media a dos decimales', () => {
  expect(media([6, 7, 8])).toBe(7);
});

test('redondea correctamente una media con decimales', () => {
  expect(media([5, 6, 8])).toBe(6.33);
});

test('lanza un error si el array está vacío', () => {
  expect(() => media([])).toThrow('Hace falta al menos una nota');
});

test('lanza un error si no recibe un array', () => {
  expect(() => media(5)).toThrow('Hace falta al menos una nota');
});

test('lanza un error si alguna nota es menor que 0', () => {
  expect(() => media([5, -1, 8])).toThrow();
});

test('lanza un error si alguna nota es mayor que 10', () => {
  expect(() => media([5, 11, 8])).toThrow();
});

//  TEST PARA APROBADO

test('un 5 es un aprobado', () => {
  expect(aprobado(5)).toBe(true);
});

test('un 6 es un aprobado', () => {
  expect(aprobado(6)).toBe(true);
});

test('un 0 es un suspenso', () => {
  expect(aprobado(0)).toBe(false);
});

test('un 10 es un aprobado', () => {
  expect(aprobado(10)).toBe(true);
});

test('lanza un error si la nota es negativa', () => {
  expect(() => aprobado(-1)).toThrow();
});

test('lanza un error si la nota es mayor que 10', () => {
  expect(() => aprobado(11)).toThrow();
});

test('lanza un error si recibe texto', () => {
  expect(() => aprobado('7')).toThrow();
});


// TEST PARA CALIFICACION

test('un 4,9 es Suspenso', () => {
  expect(calificacion(4.9)).toBe('Suspenso');
});

test('un 5 es Aprobado', () => {
  expect(calificacion(5)).toBe('Aprobado');
});

test('un 5,9 es Aprobado', () => {
  expect(calificacion(5.9)).toBe('Aprobado');
});

test('un 6 es Bien', () => {
  expect(calificacion(6)).toBe('Bien');
});

test('un 7 es Notable', () => {
  expect(calificacion(7)).toBe('Notable');
});

test('un 8,9 es Notable', () => {
  expect(calificacion(8.9)).toBe('Notable');
});

test('un 9 es Sobresaliente', () => {
  expect(calificacion(9)).toBe('Sobresaliente');
});

test('un 10 es Sobresaliente', () => {
  expect(calificacion(10)).toBe('Sobresaliente');
});

test('lanza un error si la nota es mayor que 10', () => {
  expect(() => calificacion(12)).toThrow();
});


//  TEST DE VALIDACION DE NOTA

test('rechaza una nota negativa', () => {
  expect(() => aprobado(-5)).toThrow(
    'La nota debe ser un número entre 0 y 10'
  );
});

test('rechaza una nota superior a 10', () => {
  expect(() => aprobado(15)).toThrow(
    'La nota debe ser un número entre 0 y 10'
  );
});

test('rechaza una cadena de texto', () => {
  expect(() => aprobado('cinco')).toThrow();
});

test('rechaza NaN', () => {
  expect(() => aprobado(NaN)).toThrow();
});

test('rechaza valores null', () => {
  expect(() => aprobado(null)).toThrow();
});