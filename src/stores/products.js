import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useProductsStore = defineStore('products',  {
   state: () => {
       const products = [
        {
            name: 'Samsung A16',
            price: 30000,
            description: 'The best phone',
            long_description: 'The best phone',
            image: 'public/images/Samsung Galaxy S24 Ultra 5G _ 12GB RAM, 256GB, 200MP Camera – Titanium Black.jpeg',
            brand: 'Google Pixel',
            quantity: 3
        },
        {
            name: 'Samsung Z Fold 7',
            price: 30000,
            description: 'The best phone',
            long_description: 'The best phone',
            image: 'public/images/Z fold 7.jpeg',
            brand: 'Samsung',
            quantity: 3
        },
        {
            name: 'Xiaomi 15 pro',
            price: 30000,
            description: 'The best phone',
            long_description: 'The best phone',
            image: 'public/images/xiaomi 15 pro.jpeg',
            brand: 'Xiaomi',
            quantity: 3
        },
        {
            name: 'iPhone 17 pro ',
            price: 30000,
            description: 'The best phone',
            long_description: 'The best phone',
            image: 'public/images/17 line up.jpeg',
            brand: 'iPhone',
            quantity: 3
        },

         {
            name: 'iPhone 17 pro max',
            price: 30000,
            description: 'The best phone',
            long_description: 'The best phone',
            image: 'public/images/iPhone 17 Pro Max specifications.jpeg',
            brand: 'iPhone',
            quantity: 3
        },
       ]
       const selectedProduct = ref(null)

       return{
           products,
           selectedProduct
       }
   },
   actions:{
       updateSelectedProduct (payload) {
           this.selectedProduct = payload
       },
   },
   persist: true,
})
