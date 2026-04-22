//quais ações o carrinho deve ter?

//adicionar um item ✅
async function addItem (userCart, item) {
  userCart.push(item)
  return userCart
}


//deletar um item do carrinho
async function deleteItem (userCart, name) {
  const index = userCart.findIndex((item) => item.name === name)

  if (index !== -1) {
    userCart.splice(index, 1)
  }
}

//remover um item quantidade do produto para pedir
async function deleteItemIndex (userCart, index) {
  //transforma o index visual do usuário para o index real do array
  const deleteIndex = index - 1

  //se é maior do que zero e menor do que o tamanho do carrinho
  if(index >= 0 && index < userCart.length) {
    userCart.splice(deleteIndex, 1)
  }

}

async function removeItem (userCart, item) {
  //encontrar o index do item
const indexFound = userCart.findIndex((p)=> p.name === item.name)

console.log("Index found:", indexFound)
//caso não encontreo item
if(indexFound === -1) {
  console.log("Item not found in the cart.")
  return
}

//item > 1 tem que subtrair um item, item = 1 tem que deletar do carrinho
userCart[indexFound].quantity > 1 ? userCart[indexFound].quantity-- : userCart.splice(indexFound, 1);
}


//calcular o valor total do carrinho ✅
async function calculateTotal (userCart) {
  const result = userCart.reduce((total, item) => total + item.subtotal(), 0)
  console.log('R$:',result+"\n")
}

//mostrar o carrinho completo ✅
async function displayCart (userCart) {
  console.log("Shopee Cart list:")
  await userCart.forEach((item, index) => {
   console.log(`${index + 1} - ${item.name} - R$${item.price} x ${item.quantity} = R$${item.subtotal().toFixed(2)}`)
  })
}


export { addItem, deleteItem, deleteItemIndex, calculateTotal, displayCart, removeItem }
