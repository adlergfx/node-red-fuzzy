const Vec = require("./vec")
const Edge = require("./edge");

function PLF()
{
    this.pnts = [];
}

PLF.prototype = {

    add: function(...p)
    {
        const EPS = 0.001;
        for (let e of p)
        {
            const i = this.pnts.findIndex((v)=>Math.abs(v.x-e.x) < EPS);
            if (i < 0)
            {
                this.pnts.push(e);
                continue;
            }
            if (e.y > this.pnts[i].y) this.pnts[i].y = e.y;
        }
        this.pnts.sort((a,b)=>a.x - b.x);
        return this;
    },

    cut: function(y)
    {
        let pnts = this.pnts.map((v)=>v.copy());    // add all my points
        const n = pnts.length;

        if (n === 0) return pnts;

        pnts[0].y = Math.min(pnts[0].y, y);
        pnts[n-1].y = Math.min(pnts[n-1].y, y);



        for (let e of this.getEdges())
        {
            let cp = e.cut(y);
            if (cp === null) continue;
            pnts.push(cp);
        }
        pnts = pnts.filter((v)=>v.y <= y);
        return new PLF().add(...pnts);
    },

    eval: function(x)
    {
        // because this function represents a fuzzyset y=0 means that the linguistic term
        // is not given. If no points are given, that would be a valid assumption
        if (this.pnts.length === 0) return 0;

        // fst index that is larget than x
        const idx = this.pnts.findIndex((v)=>v.x > x);
        // if it is first, we repeat fst value
        if (idx === 0) return this.pnts[0].y;
        // if we do not find any, we are behind last
        if (idx < 0) return this.pnts[this.pnts.length - 1].y;

        const a = this.pnts[idx-1];
        const b = this.pnts[idx];

        const m = (b.y-a.y) / (b.x - a.x);
        const dx = x - a.x;
        return a.y + dx * m;
    },

    getEdges: function*()
    {
        for (let i = 0; i < this.pnts.length - 1; i++)
        {
            yield new Edge(this.pnts[i], this.pnts[i + 1]);
        }
    },

    getRange(){
        if (this.pnts.length === 0) return [];
        return [this.pnts[0].x, this.pnts[this.pnts.length - 1].x];
    },

    get first()
    {
        if (this.pnts.length === 0) return undefined;
        return this.pnts[0];
    },

    get last()
    {
        if (this.pnts.length === 0) return undefined;
        return this.pnts[this.pnts.length - 1];
    },


    get length()
    {
      return this.pnts.length;
    },

    getMaxima: function(threshold = 0.001)
    {
        const ymax = this.pnts.map(p=>p.y).reduce((acc,curr)=>Math.max(acc, curr), 0);
        return this.pnts.filter((v)=>Math.abs(v.y - ymax) <= threshold);
    },

    union: function(plf)
    {
        const eps = 0.0001;
        const ip = [];
        for (let ea of this.getEdges())
        {
            for (let eb of plf.getEdges())
            {
                const t = ea.intersect(eb);
                if (t === null || t < eps || t > (1-eps)) continue;
                const px = ea.lerp(t);
                ip.push(px);
            }
        }

        // ip contains now all intersection points. These are point where we now they are
        // valid, because they are in both functions
        // for both functions we preserve the maximum
        const cp = [];
        for (let p of this.pnts)
        {
            if (plf.eval(p.x) > p.y) continue;
            cp.push(p);
        }
        for (let p of plf.pnts)
        {
            if (this.eval(p.x) > p.y) continue;
            cp.push(p);
        }

        let res = new PLF();
        res.add(...cp);
        res.add(...ip);

        return res;
    }

}


module.exports = {PLF, Edge, Vec};