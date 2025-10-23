<template>
  <div id="app">
    <nav>
      <router-link to="/register">Register</router-link> |
      <router-link to="/login">Login</router-link> |
      <router-link to="/create">Create</router-link> |
      <router-link to="/itineraries">My Itineraries</router-link>
    </nav>
    <router-view />
  </div>
</template>

<style>
nav {
  padding: 10px;
  background-color: #42b983;
  color: white;
}
nav a {
  color: white;
  margin-right: 10px;
  text-decoration: none;
}
nav a:hover {
  text-decoration: underline;
}
</style>
