//learning github using this

const Logger = require('./logger');
const logger = new Logger();

logger.emitter.on('messageLogged', (arg) => {
    console.log('Listener called', arg);
});

logger.log('Hello World')

console.log('Hello World')

console.log('Modda le')