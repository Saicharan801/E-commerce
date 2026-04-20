<script>
export default {
    data() {
        return {
            isOpen: false,
            showSearch: false,
            searchText: "",
            showDropdown: false
        }
    },

    computed: {
        products() {
            return this.$store.getters.allProducts;
        },

        filteredProducts() {
            let text = this.searchText.toLowerCase();

            if (!text) return [];

            return this.products.filter(p =>
                p.title.toLowerCase().includes(text) ||
                p.category.toLowerCase().includes(text)
            );
        }
    },
    mounted() {
        document.addEventListener("click", this.handleOutside);
    },
    beforeUnmount() {
        document.removeEventListener("click", this.handleOutside);
    },
    methods: {
        toggleMenu() {
            this.isOpen = !this.isOpen;
        },
        toggleSearch() {
            this.showSearch = !this.showSearch;
            this.isOpen = false;
        },
        goToProduct(p) {
            this.showDropdown = false;
            this.$router.push(`/product/${p.id}`);
        },
        handleOutside(e) {
        if (!this.$el.contains(e.target)) {
            this.showDropdown = false;
        }
    }
    }
}
</script>
<template>
    <div class="navbar">
        <div class="left" v-if="!showSearch">
            <h1><i>Beli-Beli.com</i></h1>

            <div class="search-box">
                <input type="text" v-model="searchText" @focus="showDropdown = true"
                    placeholder="search Product or Brand here" />

                <div v-if="showDropdown && filteredProducts.length" class="dropdown">
                    <div class="dropdown-item" v-for="p in filteredProducts" :key="p.id" @click="goToProduct(p)">
                        {{ p.title }}
                    </div>
                </div>
            </div>
        </div>

        <div class="mobile-search" v-if="showSearch">
            <input type="text" placeholder="Search Product or Brand here">
            <i class="fa-solid fa-xmark close-icon" @click="toggleSearch"></i>
        </div>
        <div class="hamburger" v-if="!showSearch">
            <div class="icons"><i class="fa-solid fa-magnifying-glass" @click="toggleSearch"></i>

            </div>
            <div class="icons"><i class="fa-solid fa-bars" @click="toggleMenu"></i></div>
        </div>
        <div class="right" :class="{ open: isOpen }">
            <router-link to="/login">Login</router-link>
            <router-link to="/register">Register</router-link>
        </div>

    </div>
</template>

<style>
.navbar {
    display: flex;
    /* align-items: center;
    justify-content: space-between; */
    padding: 12px 30px;
    background-color: #fff;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    position: sticky;
    top: 0px;
    z-index: 1000;
}

.left {
    display: flex;
    align-items: center;
    gap: 20px;
    width: 80%;
    /* padding: 0 2em; */

}

.left h1 {
    font-size: 22px;
    margin: 0;
}

.left input {
    width: 70%;
    padding: 8px 12px;
    border-radius: 6px;
    border: 1px solid #ccc;
    outline: none;
}

.right {
    width: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 50px;
    /* padding-right: ; */
}

.right a {
    text-decoration: none;
    color: #333;
    font-weight: 500;
}

.hamburger {
    display: none;
    font-size: 26px;
    cursor: pointer;
}

.mobile-search {
    display: none;
    align-items: center;
    width: 100%;
    gap: 10px;
}

.mobile-search input {
    width: 100%;
    padding: 8px 12px;
    border-radius: 6px;
    border: 1px solid #ccc;
}

.close-icon {
    font-size: 22px;
    cursor: pointer;
}

.search-box {
    position: relative;
    width: 70%;
}

.dropdown {
    position: absolute;
    top: 100%;
    left: 0;
    width: 100%;
    background: white;
    border: 1px solid #ddd;
    border-radius: 6px;
    max-height: 200px;
    overflow-y: auto;
    z-index: 2000;
}

.dropdown-item {
    padding: 10px;
    cursor: pointer;
}

.dropdown-item:hover {
    background: #f5f5f5;
}

@media (max-width:768px) {
    .left input {
        display: none;
    }

    .hamburger {
        display: flex;
        gap: 20px;
    }

    .mobile-search {
        display: flex;
    }

    .right {
        display: none;
        position: absolute;
        top: 65px;
        right: 0;
        background-color: #fff;
        flex-direction: column;
        width: 100%;
        box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);

    }

    .right.open {
        display: flex;
    }

    .right a {
        padding: 15px;
        text-align: center;
        border-bottom: 1px solid #eee;
    }

}
</style>