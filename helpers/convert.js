

function convertirTemp(temp, unidad) {
    if (unidad === 'c') {
        return (temp * 9/5) + 32;
    } else if (unidad === 'f') {
        return (temp - 32) * 5/9;
    } else {
        throw new Error('Unidad no válida. Usa "c" para Celsius o "f" para Fahrenheit.')
    }
}

module.exports = convertirTemp;