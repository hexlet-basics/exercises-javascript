Escribe una función `isLeapYear(year)` que devuelva `true` si el año es bisiesto.

Un año es bisiesto si:

- es divisible por 4, **pero no** por 100, **o**
- es divisible por 400.

Hay varias condiciones porque la Tierra da la vuelta al Sol en unos 365 días, 5 horas y 49 minutos. En cuatro años las horas sobrantes suman casi un día completo, por eso a cada cuarto año se le añade un día. Faltan unos 45 minutos para completar el día, y en 400 años se acumulan tres días de más. Los eliminan los años divisibles por 100 que no son divisibles por 400. Por eso 1900 fue un año común y 2000 fue bisiesto.

```javascript
isLeapYear(2000); // => true
isLeapYear(1900); // => false
isLeapYear(2024); // => true
isLeapYear(2023); // => false
```
