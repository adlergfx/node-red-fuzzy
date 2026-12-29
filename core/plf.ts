import Vec = require("./vec");
import Edge = require("./edge");

/** Piecewise linear function */
class PLF {

    public pnts: Vec[] = [];

    public add(...p: Vec[]): this
    {
        const EPS = 0.001;
        for (const e of p)
        {
            const i = this.pnts.findIndex((v) => Math.abs(v.x - e.x) < EPS);
            if (i < 0)
            {
                this.pnts.push(e);
                continue;
            }
            if (e.y > this.pnts[i].y) this.pnts[i].y = e.y;
        }
        this.pnts.sort((a, b) => a.x - b.x);
        return this;
    }

    public cut(y: number): PLF
    {
        // add all my points. They may be plain objects, so do not rely on Vec.copy
        let pnts = this.pnts.map((v) => new Vec(v.x, v.y));
        const n = pnts.length;

        if (n === 0) return new PLF();

        pnts[0].y = Math.min(pnts[0].y, y);
        pnts[n - 1].y = Math.min(pnts[n - 1].y, y);

        for (const e of this.getEdges())
        {
            const cp = e.cut(y);
            if (cp === null) continue;
            pnts.push(cp);
        }
        pnts = pnts.filter((v) => v.y <= y);
        return new PLF().add(...pnts);
    }

    public eval(x: number): number
    {
        // because this function represents a fuzzyset y=0 means that the linguistic term
        // is not given. If no points are given, that would be a valid assumption
        if (this.pnts.length === 0) return 0;

        // fst index that is larger than x
        const idx = this.pnts.findIndex((v) => v.x > x);
        // if it is first, we repeat fst value
        if (idx === 0) return this.pnts[0].y;
        // if we do not find any, we are behind last
        if (idx < 0) return this.pnts[this.pnts.length - 1].y;

        const a = this.pnts[idx - 1];
        const b = this.pnts[idx];

        const m = (b.y - a.y) / (b.x - a.x);
        const dx = x - a.x;
        return a.y + dx * m;
    }

    public *getEdges(): Generator<Edge, void, undefined>
    {
        for (let i = 0; i < this.pnts.length - 1; i++)
        {
            yield new Edge(this.pnts[i], this.pnts[i + 1]);
        }
    }

    /** [min, max] of x, or an empty array if there are no points */
    public getRange(): [number, number] | []
    {
        if (this.pnts.length === 0) return [];
        return [this.pnts[0].x, this.pnts[this.pnts.length - 1].x];
    }

    public get first(): Vec | undefined
    {
        return this.pnts[0];
    }

    public get last(): Vec | undefined
    {
        return this.pnts[this.pnts.length - 1];
    }

    public get length(): number
    {
        return this.pnts.length;
    }

    public getMaxima(threshold: number = 0.001): Vec[]
    {
        const ymax = this.pnts.map((p) => p.y).reduce((acc, curr) => Math.max(acc, curr), 0);
        return this.pnts.filter((v) => Math.abs(v.y - ymax) <= threshold);
    }

    public union(plf: PLF): PLF
    {
        const eps = 0.0001;
        const ip: Vec[] = [];
        for (const ea of this.getEdges())
        {
            for (const eb of plf.getEdges())
            {
                const t = ea.intersect(eb);
                if (t === null || t < eps || t > (1 - eps)) continue;
                ip.push(ea.lerp(t));
            }
        }

        // ip contains now all intersection points. These are point where we now they are
        // valid, because they are in both functions
        // for both functions we preserve the maximum
        const cp: Vec[] = [];
        for (const p of this.pnts)
        {
            if (plf.eval(p.x) > p.y) continue;
            cp.push(p);
        }
        for (const p of plf.pnts)
        {
            if (this.eval(p.x) > p.y) continue;
            cp.push(p);
        }

        const res = new PLF();
        res.add(...cp);
        res.add(...ip);

        return res;
    }

}

export { PLF, Edge, Vec };
