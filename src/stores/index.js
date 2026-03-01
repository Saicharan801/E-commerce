import { createStore } from 'vuex'
import axios from 'axios'


export default createStore({
    state() {
        return {
            products: []
        }
    },
    mutations: {
        SET_PRODUCTS(state, products) {
            state.products = products
        }
    },
    actions: {
        async fetchProducts({ commit }) {
            try {
                const response = await axios.get('https://fakestoreapi.com/products')
                commit('SET_PRODUCTS', response.data)
            }
            catch (error) {
                console.error('Error fetching products:', error)
            }
        }
    },
    getters: {
        allProducts: (state) => state.products,
        getProductById: (state) => (id) =>
            state.products.find(p => p.id === id)
    }
})