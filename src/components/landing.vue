<script>
import Offers from './offers.vue'
import Categories from './categories.vue'
import FlashSale from './flashSale.vue'
import Products from './products.vue'

export default {
  components: {
    Offers,
    Categories,
    FlashSale,
    Products
  }
}
</script>

<template>
  <Offers />
  <Categories />
  <FlashSale />
  <Products/>
</template>
