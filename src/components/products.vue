<script>
export default {
    computed: {
        products() {
            return this.$store.getters.allProducts
        }
    },

    mounted() {
        // Fetch only if store is empty
        if (!this.products.length) {
            this.$store.dispatch('fetchProducts')
        }
    },

    methods: {
        goToProduct(product) {
            this.$router.push({
                name: 'product',
                params: { id: product.id }
            })
        }
    }
}
</script>

<template>
    <div class="products-section">
        <h2>Just For You</h2>

        <div class="product-grid">
            <div class="product-card" v-for="p in products" :key="p.id" @click="goToProduct(p)">
                <span class="tag">{{ p.category }}</span>

                <img :src="p.image" />

                <h4>{{ p.title }}</h4>

                <div class="rating">
                    ⭐ {{ p.rating.rate }} · {{ p.rating.count }} Sold
                </div>

                <div class="price">
                    Rp {{ p.price.toLocaleString() }}
                </div>
            </div>
        </div>
    </div>

</template>

<style>
.products-section {
    padding: 30px;
}

.products-section h2 {
    margin-bottom: 16px;
}

.product-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
    gap: 20px;
}

.product-card {
    background: #f6f7f8;
    border-radius: 16px;
    padding: 12px;
    position: relative;
    cursor: pointer;
    transition: transform 0.2s;
}

.product-card:hover {
    transform: translateY(-4px);
}

.product-card img {
    width: 100%;
    height: 200px;
    object-fit: cover;
    border-radius: 12px;
}

.tag {
    position: absolute;
    top: 10px;
    left: 10px;
    background: #111;
    color: #fff;
    font-size: 11px;
    padding: 4px 8px;
    border-radius: 6px;
}

.rating {
    font-size: 13px;
    color: #555;
    margin: 6px 0;
}

.price {
    font-weight: 600;
    font-size: 15px;
}
</style>
