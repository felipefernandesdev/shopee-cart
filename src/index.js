/**
 *
 */

import * as cartService from './services/cart.js'
import createItem from './services/item.js'

const item1 = await createItem('Computador Gamer', 1999.99, 2)
const item2 = await createItem('Mouse Gamer', 149.99, 3)
const item3 = await createItem('Teclado Gamer', 125.99, 5)

const myCart = []
const myWishList = []

console.log('Welcome to the your Shopee Cart! \n')


await cartService.addItem(myCart, item1)
await cartService.addItem(myCart, item2)
await cartService.addItem(myCart, item3)

// await cartService.deleteItemIndex(myCart, 2)
// await cartService.deleteItem(myCart, item2.name)

await cartService.removeItem(myCart, item1)

await cartService.displayCart(myCart)
console.log("Shopee Cart total:")
await cartService.calculateTotal(myCart)





