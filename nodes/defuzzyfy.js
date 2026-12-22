const {PLF, Vec} = require("../core/plf");


let RED = undefined;

function DeFuzzyfy(config)
{
    RED.nodes.createNode(this, config);
    this.cfg = config;
    this.on("input", this.onMessage);
}

DeFuzzyfy.prototype = {

    getCP: function(){
        const yset = {
            "easein": [0,1],
            "easeout": [1,0],
            "triangle": [0,1,0],
            "trapez": [0,1,1,0]
        };
        const py = yset[this.cfg.kind || "easein"];// y values

        const p = py.map( (e,i)=>(new Vec(this.cfg.points[i], e)) );
        const plf = new PLF().add(...p);

        const range = plf.getRange();
        if (range.length === 0) return plf;
        const min = +this.cfg.min || 0;
        const max = +this.cfg.max || 0;
        if (min < range[0]) plf.add(new Vec(min, plf.eval(min)));
        if (max > range[1]) plf.add(new Vec(max, plf.eval(max)));
        return plf;
    },

    onMessage: function(msg)
    {
        const y = msg.payload;
        const plf = this.getCP();
        const t = this.cfg.topic;

        const splitted = plf.cut(y);

        if (t.length > 0) msg.topic = t;

        msg.payload = splitted.pnts;
        this.send(msg);
    }

}

function init(red)
{
    RED = red;
    RED.nodes.registerType("DeFuzzyfy", DeFuzzyfy)
}

module.exports = init;