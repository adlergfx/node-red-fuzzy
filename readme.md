# node-red-fuzzy

## Issues

- tnorm und tconorm sind sich sehr ähnlich
- es kann eingestellt werden, wie viele Werte für die normen berücksichtigt werden. Diese werden am
  topic ausgemacht. Wenn man aber 2 Werte auswählt, und es folgt ein 3. dann ist es noch fast zufällig, 
  welcher verwendet wird. 
  Es sollte ein zusätzlicher Stack festgehalten werden, in welcher Abfolge die Werte kommen und ggf.
  ältere verworfen werden. 
- FuzzySet sollte ggf. direkt die CP mit ausgeben als Basis für die DeFuzzification