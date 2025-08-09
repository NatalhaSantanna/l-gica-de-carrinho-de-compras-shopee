//CASOS DE USO
//adicionar item
async function addItem(userCart, item) {
    userCart.push(item)
}

//deletar produto
async function deleteProduct(userCart, name) {
    //procura o nome no array que está no respectivo index que será deletado
    const index = userCart.findIndex((item) => item.name === name);

    //achou o nome e retira do array
    if(index !== -1){
        userCart.splice(index, 1);
    }
}

/*remover um item
async function removeItem(userCart, index) {
    //transforma o ondex visual do usuário, para o index do backend
    const deleteIndex = index - 1;

    if(index >= 0 && index < userCart.length){
        userCart.splice(deleteIndex, 1);
    }
}*/

//remover item
async function removeItem(userCart, item) {
    //1. Caso encontre o item
    const indexFound = userCart.findIndex((p) => p.name === item.name);
   
    //2. Caso não encontre o item
    if(indexFound == -1){
        console.log("Item não encontrado");
        return;
    }

    //3. Caso tenha item > 1, subtrai 1 item
    if(userCart[indexFound].quantity > 1){
        userCart[indexFound].quantity -= 1;
        return;
    }

    //4. Caso o item seja igual a 1, deleta o item
    if(userCart[indexFound].quantity == 1){
        userCart.splice(indexFound, 1);
        return;
    }
}

//
async function displayCart(userCart) {
    console.log("Shopee Cart List:")
    userCart.forEach((item, index) => {
        console.log(
            `${index + 1}. ${item.name} - R$${item.price} | ${item.quantity}x | ${item.subtotal()}`
        )
    });
}

//calcular o total
async function calculateTotal(userCart) {
    console.log("\nShopee cart total is:")

    const result = (userCart.reduce((total, item) => total + item.subtotal(), 0));
    console.log("Total: " + result);
}

export{
    addItem,
    deleteProduct,
    removeItem,
    calculateTotal,
    displayCart
}