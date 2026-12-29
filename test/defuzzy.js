const helper = require("node-red-node-test-helper");
const defuzzyfy = require("../dist/nodes/defuzzyfy");
const {describe, it, beforeEach, afterEach} = require("node:test");

helper.init(require.resolve('node-red'));

describe("DeFuzzyfy", () => {

    beforeEach( (t, done) => {
        helper.startServer(done);
    });

    afterEach(async () => {
        await helper.unload();
        await new Promise( re=>helper.stopServer(re));
    });

    it("loading", async ()=>{
        var flow = [{
            id: "n1", type: "DeFuzzyfy", name: "test name",
            points: [25,50,0,0], kind: "easeout"
        }];
        await helper.load(defuzzyfy, flow);

        helper.getNode("n1").receive({payload: 0.8});
    });

});
