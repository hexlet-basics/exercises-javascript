Write a function `isLeapYear(year)` that returns `true` if the year is a leap year.

A year is a leap year if:

- it is divisible by 4, **but not** by 100, **or**
- it is divisible by 400.

There are several conditions because the Earth goes around the Sun in about 365 days, 5 hours and 49 minutes. Over four years the extra hours add up to almost a full day, so every fourth year gets an additional day. They fall about 45 minutes short of a full day, and over 400 years that gives three days too many. They are removed by the years that are divisible by 100 but not by 400. That is why 1900 was a common year and 2000 was a leap year.

```javascript
isLeapYear(2000); // => true
isLeapYear(1900); // => false
isLeapYear(2024); // => true
isLeapYear(2023); // => false
```
