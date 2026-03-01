<script>
export default {
    data() {
        return {
            isOpen: false,
            showSearch: false,
        }
    },
    methods: {
        toggleMenu() {
            this.isOpen = !this.isOpen;
        },
        toggleSearch() {
            this.showSearch = !this.showSearch;
            this.isOpen = false;
        }

    }
}
</script>
<template>
    <div class="navbar">
        <div class="left" v-if="!showSearch">
            <h1><i>Beli-Beli.com</i></h1>
            <input type="text" placeholder="search Product or Brand here">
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