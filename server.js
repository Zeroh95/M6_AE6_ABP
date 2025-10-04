

const yargs = require('yargs');
const chalk = require('chalk');
const convertirTemp = require('./helpers/convert.js');

// Configuración de parámetros yargs
const argv = yargs
    .option('temp', {
        alias: 't',
        describe: 'Temperatura',
        demandOption: true,
        type: 'number'
    })
    .option('unidad', {
        alias: 'u',
        describe: 'Unidad de medida',
        demanOption: true,
        type: 'string'
    })
    .fail((msg, err, yargs) => {
        console.log(chalk.red('Error: ' + (msg || err.message)));
        process.exit(1);
    })
    .argv;


if (argv.temp === undefined) {
    console.log(chalk.red('Error: Debes especificar la temperatura.'));
    process.exit(1);
}

if (isNaN(argv.temp)) {
    console.log(chalk.red('Error: El valor de temperatura debe ser numérico.'));
    process.exit(1);
}

if (!argv.unidad) {
    console.log(chalk.red('Error: Debes especificar la unidad ("c" o "f").'));
    process.exit(1);
}

const unidad = argv.unidad.toLowerCase();

if (unidad !== 'c' && unidad !== 'f') {
    console.log(chalk.yellow('Advertencia: La unidad debe ser "c" o "f".'));
    process.exit(1);
}

try {
    const resultado = convertirTemp(argv.temp, unidad);
    const nuevaUnidad = unidad === 'c' ? 'F' : 'C';
    console.log(chalk.green(`${temp}°${unidad.toUpperCase()} equivalen a ${resultado.toFixed(2)}°${nuevaUnidad}`));

} catch (error) {
    console.log(chalk.red(`Error: ${error.message}`));
}