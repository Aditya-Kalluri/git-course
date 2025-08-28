const EventEmitter = require('events');

class Logger {
    constructor() {
        this.emitter = new EventEmitter;
    }

    log(message) {
        console.log(message);
        this.emitter.emit('messageLogged', {id: 1, url: "http://mylogger.io/log"})
    }
}

module.exports = Logger;
