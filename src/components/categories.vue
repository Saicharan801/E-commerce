<script>
export default {
    data() {
        return {
            categories: [
                { name: 'T-Shirt', url: new URL('../assets/category-tshirt.png', import.meta.url).href },
                { name: 'Jacket', url: new URL('../assets/category-jacket.png', import.meta.url).href },
                { name: 'Shirt', url: new URL('../assets/category-tshirt.png', import.meta.url).href },
                { name: 'Jeans', url: new URL('../assets/category-jeans.png', import.meta.url).href },
                { name: 'Shoes', url: new URL('../assets/category-shoe.png', import.meta.url).href },
                { name: 'Watches', url: new URL('../assets/category-watch.png', import.meta.url).href },
                { name: 'Cap', url: new URL('../assets/category-cap.png', import.meta.url).href }
            ]
        }
    }
}
</script>

<template>
    <div class="categories">
        <div class="category-item" v-for="(cat, index) in categories" :key="index">
            <div class="icon">
                <img :src="cat.url" :alt="cat.name">
            </div>
            <p>{{ cat.name }}</p>
        </div>
    </div>
</template>
<style>
.categories {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 25px 40px;
    background: #fff;
}

.category-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    cursor: pointer;
}

.category-item p {
    margin-top: 8px;
    font-size: 14px;
    font-weight: 500;
}

.icon {
    width: 70px;
    height: 70px;
    border-radius: 50%;
    background: #f3f3f3;
    display: flex;
    align-items: center;
    justify-content: center;
}

.icon img {
    width: 35px;
    height: 35px;
    object-fit: contain;
}
</style>
