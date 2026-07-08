# Temperature Converter

A small web app that converts a temperature between Celsius, Fahrenheit, and Kelvin, with input validation.

## Features
- Text input for the temperature value, validated to ensure it's a real number
- Dropdown menus to pick the "from" and "to" units (Celsius, Fahrenheit, Kelvin)
- Convert button that triggers the calculation
- Result area showing the converted value with its unit
- Extra-challenge Kelvin conversion included, plus a check that rejects values below absolute zero (−273.15 °C)
- Auto-adjusts the "to" unit if it matches the "from" unit, and supports pressing Enter to convert

## Files
- `index.html` — form markup (input, dropdowns, button, result box)
- `style.css` — light card-style UI, responsive to small screens
- `script.js` — conversion logic and input validation

## Run it
Open `index.html` in a browser, type a number, choose units, and click **Convert**.

## How the conversion works
Internally, every input is first converted to Celsius, then from Celsius to the target unit:
- `C → F`: `(C × 9/5) + 32`
- `C → K`: `C + 273.15`
- Reverse formulas are used for F → C and K → C
