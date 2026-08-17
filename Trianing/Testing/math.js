function calculateTotal (price , taxRate){
      return price + price * taxRate 
}

const itemPrice = 100 ;

const tax = 0.14 ;

console.log("Total Price" , calculateTotal(itemPrice , tax));