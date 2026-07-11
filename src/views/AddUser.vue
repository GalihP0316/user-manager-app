<template>
  <div class="max-w-md mx-auto">
    <h1 class="text-2xl font-bold text-gray-800 mb-1">Tambah User</h1>
    <p class="text-sm text-gray-500 mb-6">Isi form di bawah untuk menambahkan user baru ke MockAPI</p>

    <form @submit.prevent="handleSubmit" class="bg-white rounded-xl shadow-sm p-6 flex flex-col gap-4">
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">Nama</label>
        <input
          v-model.trim="form.name"
          type="text"
          placeholder="Contoh: Budi Santoso"
          class="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500"
          :class="{ 'border-red-400': errors.name }"
        />
        <p v-if="errors.name" class="text-xs text-red-500 mt-1">{{ errors.name }}</p>
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">Email</label>
        <input
          v-model.trim="form.email"
          type="email"
          placeholder="Contoh: budi@email.com"
          class="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500"
          :class="{ 'border-red-400': errors.email }"
        />
        <p v-if="errors.email" class="text-xs text-red-500 mt-1">{{ errors.email }}</p>
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">Jabatan (opsional)</label>
        <input
          v-model.trim="form.jobTitle"
          type="text"
          placeholder="Contoh: Frontend Developer"
          class="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500"
        />
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">Avatar URL (opsional)</label>
        <input
          v-model.trim="form.avatar"
          type="text"
          placeholder="Contoh: https://i.pravatar.cc/150?img=12"
          class="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500"
        />
      </div>

      <div v-if="submitError" class="bg-red-50 border border-red-200 text-red-700 rounded-lg p-3 text-sm">
        Gagal menyimpan: {{ submitError }}
      </div>
      <div v-if="submitSuccess" class="bg-green-50 border border-green-200 text-green-700 rounded-lg p-3 text-sm">
        User berhasil ditambahkan! Mengarahkan ke daftar user...
      </div>

      <div class="flex gap-3 pt-2">
        <button
          type="submit"
          :disabled="submitting"
          class="flex-1 bg-brand-600 hover:bg-brand-700 disabled:opacity-60 disabled:cursor-not-allowed text-white text-sm font-medium py-2.5 rounded-lg shadow-sm transition"
        >
          {{ submitting ? 'Menyimpan...' : 'Simpan User' }}
        </button>
        <router-link
          to="/"
          class="flex-1 text-center border border-gray-300 hover:bg-gray-50 text-gray-700 text-sm font-medium py-2.5 rounded-lg transition"
        >
          Batal
        </router-link>
      </div>
    </form>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import axios from 'axios'

// URL MockAPI project kamu (harus sama dengan UserList.vue)
const API_URL = 'https://6a4a6bf2edfa6a2b5fd7d8df.mockapi.io/users'

const router = useRouter()

const form = reactive({
  name: '',
  email: '',
  jobTitle: '',
  avatar: '',
})

const errors = reactive({
  name: '',
  email: '',
})

const submitting = ref(false)
const submitError = ref('')
const submitSuccess = ref(false)

function validate() {
  errors.name = form.name ? '' : 'Nama wajib diisi'
  errors.email = ''
  if (!form.email) {
    errors.email = 'Email wajib diisi'
  } else if (!/^\S+@\S+\.\S+$/.test(form.email)) {
    errors.email = 'Format email tidak valid'
  }
  return !errors.name && !errors.email
}

async function handleSubmit() {
  submitError.value = ''
  submitSuccess.value = false
  if (!validate()) return

  submitting.value = true
  try {
    await axios.post(API_URL, {
      name: form.name,
      email: form.email,
      jobTitle: form.jobTitle,
      avatar: form.avatar,
    })
    submitSuccess.value = true
    setTimeout(() => router.push('/'), 900)
  } catch (err) {
    submitError.value = err.message
  } finally {
    submitting.value = false
  }
}
</script>
