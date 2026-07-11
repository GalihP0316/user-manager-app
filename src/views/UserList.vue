<template>
  <div>
    <div class="flex items-center justify-between mb-6">
      <div>
        <h1 class="text-2xl font-bold text-gray-800">Daftar User</h1>
        <p class="text-sm text-gray-500">Data diambil langsung dari MockAPI</p>
      </div>
      <router-link
        to="/add"
        class="inline-flex items-center gap-1.5 bg-brand-600 hover:bg-brand-700 text-white text-sm font-medium px-4 py-2 rounded-lg shadow-sm transition"
      >
        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4" />
        </svg>
        Tambah User
      </router-link>
    </div>

    <!-- Loading state -->
    <div v-if="loading" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      <div v-for="n in 6" :key="n" class="bg-white rounded-xl shadow-sm p-4 animate-pulse">
        <div class="h-4 bg-gray-200 rounded w-2/3 mb-3"></div>
        <div class="h-3 bg-gray-200 rounded w-1/2 mb-2"></div>
        <div class="h-3 bg-gray-200 rounded w-1/3"></div>
      </div>
    </div>

    <!-- Error state -->
    <div v-else-if="error" class="bg-red-50 border border-red-200 text-red-700 rounded-xl p-4 text-sm">
      Gagal memuat data user: {{ error }}. Pastikan URL MockAPI pada
      <code class="bg-red-100 px-1 rounded">src/views/UserList.vue</code> sudah benar.
      <button @click="fetchUsers" class="ml-2 underline font-medium">Coba lagi</button>
    </div>

    <!-- Empty state -->
    <div v-else-if="users.length === 0" class="text-center py-16 text-gray-400">
      <p class="text-lg">Belum ada user.</p>
      <router-link to="/add" class="text-brand-600 hover:underline font-medium">Tambah user pertama</router-link>
    </div>

    <!-- User grid -->
    <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      <div
        v-for="user in users"
        :key="user.id"
        class="bg-white rounded-xl shadow-sm hover:shadow-md transition p-4 flex flex-col gap-2"
      >
        <div class="flex items-center gap-3">
          <img
            v-if="user.avatar"
            :src="user.avatar"
            :alt="user.name || 'avatar'"
            class="h-10 w-10 rounded-full object-cover bg-gray-100"
            @error="$event.target.style.display = 'none'"
          />
          <div v-else class="h-10 w-10 rounded-full bg-brand-100 text-brand-700 flex items-center justify-center font-semibold uppercase">
            {{ (user.name || '?').charAt(0) }}
          </div>
          <div class="min-w-0">
            <p class="font-semibold text-gray-800 truncate">{{ user.name || '(Tanpa nama)' }}</p>
            <p class="text-sm text-gray-500 truncate">{{ user.email || '-' }}</p>
          </div>
        </div>
        <p v-if="user.jobTitle || user.job" class="text-xs text-gray-400 mt-1">
          {{ user.jobTitle || user.job }}
        </p>

        <div class="flex gap-2 mt-3 pt-3 border-t border-gray-100">
          <router-link
            :to="`/edit/${user.id}`"
            class="flex-1 text-center text-xs font-medium px-3 py-1.5 rounded-lg border border-brand-200 text-brand-700 hover:bg-brand-50 transition"
          >
            Edit
          </router-link>
          <button
            @click="confirmDelete(user)"
            :disabled="deletingId === user.id"
            class="flex-1 text-center text-xs font-medium px-3 py-1.5 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 disabled:opacity-60 disabled:cursor-not-allowed transition"
          >
            {{ deletingId === user.id ? 'Menghapus...' : 'Hapus' }}
          </button>
        </div>
      </div>
    </div>

    <!-- Error hapus -->
    <div v-if="deleteError" class="mt-4 bg-red-50 border border-red-200 text-red-700 rounded-xl p-4 text-sm">
      Gagal menghapus user: {{ deleteError }}
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'

// URL MockAPI project kamu
const API_URL = 'https://6a4a6bf2edfa6a2b5fd7d8df.mockapi.io/users'

const users = ref([])
const loading = ref(true)
const error = ref(null)

const deletingId = ref(null)
const deleteError = ref(null)

async function fetchUsers() {
  loading.value = true
  error.value = null
  try {
    const res = await axios.get(API_URL)
    users.value = res.data
  } catch (err) {
    error.value = err.message
  } finally {
    loading.value = false
  }
}

async function confirmDelete(user) {
  const yakin = window.confirm(`Hapus user "${user.name || user.email}"? Aksi ini tidak bisa dibatalkan.`)
  if (!yakin) return

  deleteError.value = null
  deletingId.value = user.id
  try {
    await axios.delete(`${API_URL}/${user.id}`)
    users.value = users.value.filter((u) => u.id !== user.id)
  } catch (err) {
    deleteError.value = err.message
  } finally {
    deletingId.value = null
  }
}

onMounted(fetchUsers)
</script>
