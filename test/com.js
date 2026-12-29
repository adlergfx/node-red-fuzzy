const {describe, it, before, after, afterEach} = require("node:test");
const helper = require("node-red-node-test-helper");
const com = require("../dist/nodes/com");


describe("com", ()=>{

    before((t) => helper.startServer());
    afterEach(()=>helper.unload());
    after( (t) => helper.stopServer() );

    it("mom", async ()=>{

        let flow = [{ id: "n1", type: "CoM", name: "test name", count: 2, method: "mom" }];
        await helper.load(com, flow);

        const a = [{"x":0,"y":0.82},{"x":29.5,"y":0.82},{"x":50,"y":0}];
        const b = [{"x":25,"y":0},{"x":29.5,"y":0.18},{"x":70.5,"y":0.18},{"x":75,"y":0}];

        let n = helper.getNode("n1");

        n.receive({payload: a, topic: "A"});
        n.receive({payload: b, topic: "B"});
    });

    it("no activation", async ()=> {

        let flow = [{id: "n1", type: "CoM", name: "test name", count: 1, method: "com"}];
        await helper.load(com, flow);

        const a = [{"x": 50, "y": 0.0}, {"x": 100, "y": 0}];
        let n = helper.getNode("n1");

        n.receive({payload: a, topic: "A"});
    });
});