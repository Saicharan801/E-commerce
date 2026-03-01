<script>
export default {
    data() {
        return {
            timeLeft: 10 * 60 * 60,
            timer: null,
            products: [
                {
                    id:1,
                    name: "EliteShield Performance Jacket",
                    price: 255000,
                    oldPrice: 268000,
                    img: "https://tse1.explicit.bing.net/th/id/OIP.YMtUrD6HxEbAKcKCcrtdZwHaHa?rs=1&pid=ImgDetMain&o=7&rm=3"
                },
                {
                    id:2,
                    name: "Gentlemen Gray Hat",
                    price: 99000,
                    oldPrice: 160000,
                    img: "https://tse3.mm.bing.net/th/id/OIP.JkbBStFGB8Iq9leGLW2rswHaE7?rs=1&pid=ImgDetMain&o=7&rm=3"
                },
                {
                    id:3,
                    name: "OptiZoom Camera Bag",
                    price: 250000,
                    oldPrice: 426000,
                    img: "https://travelothon.com/wp-content/uploads/2023/08/SIDRUM.jpg"
                },
                {
                    id:4,
                    name: "Cloudy Chic Heels",
                    price: 270000,
                    oldPrice: 680000,
                    img: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2"
                },
                {
                    id:5,
                    name: "Premium Sneakers",
                    price: 320000,
                    oldPrice: 450000,
                    img: "https://th.bing.com/th?id=OPAC.Af%2fgE6eVN5gTRA474C474&w=220&h=220&c=17&o=5&dpr=1.5&pid=21.1"
                },
                {
                    id:6,
                    name: "Stylish Backpack",
                    price: 180000,
                    oldPrice: 260000,
                    img: "https://images.unsplash.com/photo-1598032895397-b9472444bf93"
                },
                {
                    id:7,
                    name: "Luxury Watch",
                    price: 450000,
                    oldPrice: 650000,
                    img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30"
                }
            ]
        }
    },
    methods: {
        scrollLeft() {
            this.$refs.slider.scrollTo({
                left: 0,
                behavior: "smooth"
            })
        },
        scrollRight() {
            const el = this.$refs.slider
            el.scrollTo({
                left: el.scrollWidth,
                behavior: "smooth"
            })
        },
    goToProduct(product) {
            this.$router.push({
                name: 'product',
                params:{id:product.id}
            })
        }
    },
    computed: {
        formattedTime() {
            const hours = String(Math.floor(this.timeLeft / 3600)).padStart(2, '0')
            const minutes = String(Math.floor((this.timeLeft % 3600) / 60)).padStart(2, '0')
            const seconds = String(this.timeLeft % 60).padStart(2, '0')
            return `${hours} : ${minutes} : ${seconds}`
        }
    },
    mounted() {
        this.timer = setInterval(() => {
            if (this.timeLeft > 0) {
                this.timeLeft--
            } else {
                clearInterval(this.timer)
            }
        }, 1000)
    },
    beforeUnmount() {
        clearInterval(this.timer)
    }
}
</script>

<template>
    <div class="flash-sale">
        <div class="flash-header">
            <div class="title">
                ⚡ <span>Flash Sale</span>
                <span class="timer">{{ formattedTime }}</span>
            </div>

            <div class="arrows">
                <button @click="scrollLeft">‹</button>
                <button @click="scrollRight">›</button>
            </div>
        </div>

        <div class="slider" ref="slider">
            <div class="card" v-for="(p, i) in products" :key="i" @click="goToProduct(p)">
                <div class="img-box">
                    <img :src="p.img" />
                    <span class="wishlist">♡</span>
                </div>

                <h4>{{ p.name }}</h4>

                <div class="price">
                    <span class="new">Rp{{ p.price.toLocaleString() }}</span>
                    <span class="old">Rp{{ p.oldPrice.toLocaleString() }}</span>
                </div>

                <div class="progress">
                    <span></span>
                </div>

                <small>9/10 Sale</small>
            </div>
        </div>
    </div>
</template>

<style>
.flash-sale {
    padding: 20px 30px;
    background: #fff;
}

.flash-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 15px;
}

.title {
    font-size: 18px;
    font-weight: 600;
}

.arrows button {
    width: 34px;
    height: 34px;
    border-radius: 6px;
    border: 1px solid #ddd;
    background: #fff;
    cursor: pointer;
    margin-left: 6px;
}

.slider {
    display: flex;
    gap: 16px;
    overflow-x: auto;
    scroll-behavior: smooth;
}

.slider::-webkit-scrollbar {
    display: none;
}

.card {
    min-width: 220px;
    background: #f9f9f9;
    border-radius: 14px;
    padding: 12px;
    flex-shrink: 0;
}

.img-box {
    position: relative;
}

.img-box img {
    width: 100%;
    height: 180px;
    object-fit: cover;
    border-radius: 12px;
}

.wishlist {
    position: absolute;
    top: 8px;
    right: 8px;
    background: #fff;
    border-radius: 50%;
    padding: 4px 6px;
    font-size: 14px;
}

.card h4 {
    font-size: 14px;
    margin: 8px 0;
}

.price {
    display: flex;
    gap: 6px;
    align-items: center;
}

.price .new {
    font-weight: 600;
}

.price .old {
    text-decoration: line-through;
    color: #999;
    font-size: 12px;
}

.progress {
    height: 6px;
    background: #ddd;
    border-radius: 4px;
    margin: 6px 0;
}

.progress span {
    width: 70%;
    height: 100%;
    background: #111;
    display: block;
    border-radius: 4px;
}

.title {
    display: flex;
    align-items: center;
    gap: 10px;
    font-weight: 600;
}

.timer {
    background: #ff3f6c;
    color: #fff;
    padding: 4px 8px;
    border-radius: 6px;
    font-size: 13px;
}
</style>