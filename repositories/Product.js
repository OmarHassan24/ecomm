const Repository = require("./repositories");

class productRepository extends Repository {}

module.exports = new productRepository("products.json");
