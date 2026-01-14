import { create } from "zustand";
import { persist } from "zustand/middleware";

const  useCartStore = create( persist( (set,get)=>({
    cartitems:[],

    addToCart:(product) => {
        
        const cart = get().cartitems 
        const existingItem = cart.find((item) => item.id === product.id)
         if(existingItem){
            set({ cartitems: cart.map((item) =>
            item.id === product.id 
            ? { ...item, quantity: item.quantity +1 } 
            : item
         ),
         })
         return "updated"
        }  
            else{
                set({
                    cartitems :[
                        ...cart, {
                            id: product.id,
                            title: product.title,
                            price: product.price,
                            image: product.images[0],
                            quantity:1
                        }
                    ]
                })
                return "added";
            }

        }, // add to cart 
        
        removeFromCart:(id) => {
            set({
            cartitems: get().cartitems.filter(
                (item) => item.id !=id
            ),
        });
        } ,// remove items
        increaseQuantity:(id) => {
            set({
                cartitems: get().cartitems.map((item)=> item.id === id ? {...item, quantity: item.quantity+1}: item),
            })
        } ,// increase quantity
         decreaseQuantity:(id) => {
            set({
                cartitems: get().cartitems.map((item)=> item.id === id ? {...item, quantity: item.quantity-1}: item).filter((item)=> item.quantity>0),
            })
        },// decrease quantity
        totalItems:() =>
            get().cartitems.reduce((total,item) => total + item.quantity,0)

    }
    
)))

export default useCartStore;