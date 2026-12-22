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

        return new PLF().add(
            py.map( (e,i)=>(new Vec(this.cfg.points[i], e)) )
        );
    },

    /*
    split: function(y,p0, p1)
    {
        // if both points are on same side of y no intersection is required
        if (Math.sign(p0.y - y) === Math.sign(p1.y - y)) return undefined;

        const m = (p1.y - p0.y) / (p1.x - p0.x);
        const y0 = y - p0.y;
        const dx = y0 / m;

        return {x: p0.x + dx , y: y}
    },*/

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