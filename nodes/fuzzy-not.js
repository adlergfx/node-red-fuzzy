let RED = undefined;

function FuzzyNot(config)
{
    RED.nodes.createNode(this, config);
    this.cfg = config;
    this.on('input', this.onMessage);
}

FuzzyNot.prototype = {
    onMessage: function(msg)
    {
        msg.payload = 1 - msg.payload;
        this.send(msg);
    }
}

function init(red)
{
    RED = red;
    RED.nodes.registerType('Not', FuzzyNot);
}


module.exports = init;