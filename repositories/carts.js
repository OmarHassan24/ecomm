const Repository =require('./repositories');

class cartsRepository extends Repository{};

module.exports=new cartsRepository('carts.json');