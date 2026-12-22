const {EaseIn, EaseOut, Triangle, Trapez} = require("../core/fuzzy");

let RED = null;

function Fuzzyfy(config)
{
  RED.nodes.createNode(this, config);
  this.func = undefined;
  const p = config.points;
  this.cfg = config;
  switch (+config.kind)
  {
    case 0: this.func = new EaseIn(...p); break;
    case 1: this.func = new EaseOut(...p); break;
    case 2: this.func = new Triangle(...p); break;
    case 3: this.func = new Trapez(...p); break;
  }

  this.on('input', this.onMessage);
}

Fuzzyfy.prototype = {
  onMessage: function (msg)
  {
    if (this.func === undefined)
    {
      this.error("Not implemented", msg);
      return;
    }

    msg.payload = this.func.fuzzyfy(+msg.payload);
    if (this.cfg.topic.length > 0) msg.topic = this.cfg.topic;
    this.send(msg);
  }
};

function init(red){
  RED = red;
  RED.nodes.registerType("Fuzzyfy", Fuzzyfy);
}

module.exports = init;