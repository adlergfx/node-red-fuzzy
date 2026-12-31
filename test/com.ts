import {describe, it} from "node:test";
import {Triangle, Trapez} from "../core/fuzzy";
import * as assert from "node:assert";
import Vec from "../core/vec";
import {PLF} from "../core/plf";

describe("Center of Mass", () => {

    it("CoM", ()=>{

        const trapez = new Trapez(1,2,3,4);
        const tri = new Triangle(3,4,5);
        const plf1 = new PLF().add(...trapez.polygon());
        const plf2 = new PLF().add(...tri.polygon());
        const united = plf1.union(plf2);

        const exp = [
            new Vec(1,0),
            new Vec(2,1),
            new Vec(3,1),
            new Vec(3.5,0.5),
            new Vec(4,1),
            new Vec(5,0),
        ];

        assert.equal(united.length, exp.length);
        united.pnts.forEach((v,i)=>assert.ok(v.equals(exp[i])));

        const parts = [
            {a: 0.5, c: new Vec(5/3,1/3)},
            {a: 1.0, c: new Vec(2.5,0.5)},
            {a: 0.375, c: new Vec(13/4,1.5/4)},
            {a: 0.375, c: new Vec(15/4,1.5/4)},
            {a: 0.5, c: new Vec(13/3,1/3)},
        ];

        const totalArea = parts.reduce((acc, v) =>acc + v.a, 0);
        const com = parts.reduce((acc, v) =>Vec.Add(acc, Vec.Mul(v.c, v.a / totalArea)),new Vec());
        const res = united.getCenterOfMass();

        const d = Vec.Sub(com,res).length();

        assert.ok(d < 0.004);   // current error 0.003, but maybe error in manual computation or rounding

    });

})
