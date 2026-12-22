function Normbase(config){
    this.cfg = config;
    this.values = {};
    this.queue = [];
}

Normbase.prototype = {

    getNorms: function(){
        return {};
    },

    onMessage: function(msg){

        if (this.values[msg.topic] === undefined) {
            this.queue.push(msg.topic);
            while (this.queue.length > this.cfg.count)
            {
                const old = this.queue.shift();
                delete this.values[old];
            }
        }
        this.values[msg.topic] = msg.payload;
        const vals =  Object.values(this.values);
        if ( vals.length < this.cfg.count ) return;

        const norms = this.getNorms();

        if (this.cfg.topic.length > 0) msg.topic = this.cfg.topic;
        msg.payload = norms[this.cfg.kind](vals);

        this.send(msg);
    }
}

module.exports = Normbase;