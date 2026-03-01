<script>
import Navbar from '../src/components/navbar.vue'

export default{
  components:{
    Navbar,
    
  }
}
</script>
<template>
  <Navbar/>
  <router-view />
</template>