import { ItemCounter } from "./shopping-cart/itemCounter";

interface ItemInCart {
  productName: string;
  quantity: number;
}

const itemsInCart: ItemInCart[] = [ 
  { productName: 'Nintendo Switch 2', quantity: 1 },
  { productName: 'PlayStation 5', quantity: 2 },
  { productName: 'Xbox Series X', quantity: 5 },
];


export function FirstStepsApp() {
  return (
    <>
        <h1>Carrito de compras</h1>
        {/* <ItemCounter name="Nintendo Switch 2" quantity={1} />
        <ItemCounter name="PlayStation 5" quantity={2} />
        <ItemCounter name="Xbox Series X" quantity={5} /> */}

        { itemsInCart.map( ({productName, quantity}) => (
            <ItemCounter 
                key={ productName }
                name={ productName }
                quantity={ quantity }
            />
        )) }
    </>
  )
}