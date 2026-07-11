<template>
  <div class="max-w-md mx-auto">
    <h1 class="text-2xl font-bold text-gray-800 mb-1">Edit User</h1>
    <p class="text-sm text-gray-500 mb-6">Ubah data user lalu simpan perubahan ke MockAPI</p>

    <!-- Loading state saat ambil data lama -->
    <div v-if="loadingUser" class="bg-white rounded-xl shadow-sm p-6 animate-pulse flex flex-col gap-4">
      <div class="h-4 bg-gray-200 rounded w-1/3"></div>
      <div class="h-9 bg-gray-200 rounded"></div>
      <div class="h-4 bg-gray-200 rounded w-1/3"></div>
      <div class="h-9 bg-gray-200 rounded"></div>
    </div>

    <!-- Error ambil data -->
    <div v-else-if="loadError" class="bg-red-50 border border-red-200 text-red-700 rounded-xl p-4 text-sm">
      Gagal memuat data user: {{ loadError }}.
      <button @click="fetchUser" class="ml-2 underline font-medium">Coba lagi</button>
    </div>

    <form v-else @submit.prevent="handleSubmit" class="bg-white rounded-xl shadow-sm p-6 flex flex-col gap-4">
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
        Perubahan berhasil disimpan! Mengarahkan ke daftar user...
      </div>

      <div class="flex gap-3 pt-2">
        <button
          type="submit"
          :disabled="submitting"
          class="flex-1 bg-brand-600 hover:bg-brand-700 disabled:opacity-60 disabled:cursor-not-allowed text-white text-sm font-medium py-2.5 rounded-lg shadow-sm transition"
        >
          {{ submitting ? 'Menyimpan...' : 'Simpan Perubahan' }}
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
import { reactive, ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import axios from 'axios'

// URL MockAPI project kamu (harus sama dengan UserList.vue & AddUser.vue)
const API_URL = 'https://6a4a6bf2edfa6a2b5fd7d8df.mockapi.io/users'

const props = defineProps({
  id: {
    type: String,
    required: true,
  },
})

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

const loadingUser = ref(true)
const loadError = ref(null)

const submitting = ref(false)
const submitError = ref('')
const submitSuccess = ref(false)

async function fetchUser() {
  loadingUser.value = true
  loadError.value = null
  try {
    const res = await axios.get(`${API_URL}/${props.id}`)
    form.name = res.data.name || ''
    form.email = res.data.email || ''
    form.jobTitle = res.data.jobTitle || ''
    form.avatar = res.data.avatar || ''
  } catch (err) {
    loadError.value = err.message
  } finally {
    loadingUser.value = false
  }
}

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
    await axios.put(`${API_URL}/${props.id}`, {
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

onMounted(fetchUser)
</script>
