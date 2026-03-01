<script>
export default {
  data() {
    return {
      selectedSize: '',
      address: ''
    }
  },

  computed: {
    product() {
      const id = Number(this.$route.params.id)
      return this.$store.getters.allProducts.find(p => p.id === id)
    }
  },

  mounted() {
    if (!this.$store.getters.allProducts.length) {
      this.$store.dispatch('fetchProducts')
    }
  }
}
</script>
<template>
  <div v-if="product" class="product-page">

    <div class="image-section">
      <img :src="product.image" />
    </div>

    <div class="details-section">
      <h2>{{ product.title }}</h2>

      <h3>Rp {{ product.price.toLocaleString() }}</h3>

      <div class="sizes">
        <p>Select Size</p>
        <button
          v-for="size in ['S', 'M', 'L', 'XL']"
          :key="size"
          :class="{ active: selectedSize === size }"
          @click="selectedSize = size"
        >
          {{ size }}
        </button>
      </div>

      <div class="address">
        <p>Delivery Address</p>
        <input type="text" placeholder="Enter address" v-model="address" />
      </div>

      <p class="delivery">
         Delivery in 3–5 business days
      </p>

      <button class="cart-btn">
        Add to Cart
      </button>
    </div>
  </div>
</template>

<style>
.product-page {
    display: flex;
    gap: 40px;
    padding: 40px;
}

.image-section img {
    width: 380px;
    border-radius: 16px;
}

.details-section {
    max-width: 400px;
}

.sizes button {
    margin-right: 10px;
    padding: 8px 14px;
    border: 1px solid #ccc;
    background: #fff;
    cursor: pointer;
    border-radius: 6px;
}

.sizes .active {
    border-color: #ff3f6c;
    background: #ff3f6c;
    color: #fff;
}

.address input {
    width: 100%;
    padding: 8px;
    margin-top: 6px;
    border-radius: 6px;
    border: 1px solid #ccc;
}

.delivery {
    margin: 15px 0;
    color: #555;
}

.cart-btn {
    width: 100%;
    padding: 12px;
    background: #ff3f6c;
    border: none;
    color: #fff;
    font-size: 16px;
    border-radius: 8px;
    cursor: pointer;
}
</style>