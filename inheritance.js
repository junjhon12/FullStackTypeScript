"use strict";
class Item {
    id;
    description;
    price;
    level;
    getId() {
        return this.id;
    }
}
class Sword extends Item {
    rarity;
    getRarity() {
        return this.rarity;
    }
}
const sword = new Sword();
sword.id = '001';
sword.description = 'Copper Sword';
sword.price = 10.99;
sword.rarity = 'uncommon';
console.log("id", sword.getId());
console.log("Rarity", sword.getRarity());
