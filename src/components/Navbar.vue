<template>
   <v-app-bar color = "blue">
      <v-app-bar-title>The Phone Shop</v-app-bar-title>
      <v-btn to="/"> Home</v-btn>
      <v-btn to="/Products"> Products</v-btn>
      <v-btn v-if="isLoggedIn" to="/Order"> My Orders</v-btn>
      <v-btn v-if="isLoggedIn && isAdmin" to="/Admin"> Admin</v-btn>
      <v-btn v-if="!isLoggedIn" to="/Login"> Login</v-btn>
      <v-btn v-else to="/Profile"> Profile</v-btn>
   </v-app-bar>
</template>

<script setup>

const isLoggedIn = localStorage.getItem("isLoggedIn");
const isAdmin = localStorage.getItem("isAdmin");

</script>