module.exports = {
  credit: require("./credit"),
  pipeline: require("./pipeline/generationPipeline"),
  server: {
    guards: require("./server/guards"),
  },
  ui: require("./ui/messages"),
};
