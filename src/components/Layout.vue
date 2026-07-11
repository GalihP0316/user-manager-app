<template>
  <div class="min-h-screen flex flex-col">
    <!-- Navbar -->
    <header class="bg-gradient-to-r from-brand-600 to-brand-500 shadow-md sticky top-0 z-10">
      <nav class="max-w-5xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
        <router-link to="/" class="flex items-center gap-2 text-white font-bold text-lg">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M17 20h5v-2a4 4 0 00-3-3.87M9 20H4v-2a4 4 0 013-3.87m6-5.13a4 4 0 11-8 0 4 4 0 018 0zm6 3a4 4 0 10-8 0" />
          </svg>
          User Manager
        </router-link>

        <!-- Desktop menu -->
        <div class="hidden sm:flex items-center gap-2">
          <router-link
            to="/"
            class="px-3 py-1.5 rounded-lg text-sm font-medium transition"
            :class="isActive('/') ? 'bg-white text-brand-700' : 'text-white/90 hover:bg-white/10'"
          >
            Daftar User
          </router-link>
          <router-link
            to="/add"
            class="px-3 py-1.5 rounded-lg text-sm font-medium transition"
            :class="isActive('/add') ? 'bg-white text-brand-700' : 'text-white/90 hover:bg-white/10'"
          >
            Tambah User
          </router-link>
        </div>

        <!-- Mobile hamburger -->
        <button
          class="sm:hidden text-white p-1.5 rounded-md hover:bg-white/10"
          @click="menuOpen = !menuOpen"
          aria-label="Toggle menu"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path v-if="!menuOpen" stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            <path v-else stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </nav>

      <!-- Mobile menu -->
      <transition name="fade">
        <div v-if="menuOpen" class="sm:hidden bg-brand-600 px-4 pb-3 flex flex-col gap-1">
          <router-link
            to="/"
            class="px-3 py-2 rounded-lg text-sm font-medium"
            :class="isActive('/') ? 'bg-white text-brand-700' : 'text-white/90 hover:bg-white/10'"
            @click="menuOpen = false"
          >
            Daftar User
          </router-link>
          <router-link
            to="/add"
            class="px-3 py-2 rounded-lg text-sm font-medium"
            :class="isActive('/add') ? 'bg-white text-brand-700' : 'text-white/90 hover:bg-white/10'"
            @click="menuOpen = false"
          >
            Tambah User
          </router-link>
        </div>
      </transition>
    </header>

    <!-- Main content -->
    <main class="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
      <slot />
    </main>

    <!-- Footer -->
    <footer class="text-center text-xs text-gray-400 py-4">
      Praktikum Pertemuan 16 &mdash; User Manager App (Vue 3 + Tailwind + MockAPI)
    </footer>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const menuOpen = ref(false)

function isActive(path) {
  return route.path === path
}
</script>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.15s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
