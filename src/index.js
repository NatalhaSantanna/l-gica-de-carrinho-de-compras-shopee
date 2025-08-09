import * as cartService from "./services/cart.js"
import createItem from "./services/item.js";

const myCart = [];
const myWishList = [];

console.log("Welcome to your Shopee Cart")

//criando 2 itens
const item1 = await createItem("Polly Pocket", 20.99, 1);
const item2 = await createItem("Polly Pocket com pelúcia", 39.99, 3);

//adicionei 2 itens ao carrinho
await cartService.addItem(myCart, item1);
await cartService.addItem(myCart, item2);

await cartService.removeItem(myCart, item2);

await cartService.displayCart(myCart);

//deletei os dois itens do carrinho
//await cartService.deleteProduct(myCart, item1.name);
//await cartService.deleteProduct(myCart, item2.name);

await cartService.calculateTotal(myCart);