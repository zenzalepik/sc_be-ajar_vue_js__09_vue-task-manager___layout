import { render, fireEvent } from '@testing-library/vue'
import TaskForm from '../components/TaskForm.vue'

test('menampilkan input dan tombol', async () => {
  const { getByPlaceholderText, getByText } = render(TaskForm)
  getByPlaceholderText('Tulis tugas baru...')
  getByText('Tambah')
})

test('validasi input kosong', async () => {
  const { getByPlaceholderText, getByText, findByText } = render(TaskForm)
  const input = getByPlaceholderText('Tulis tugas baru...')

  // Simulasi pengguna: isi lalu hapus
  await fireEvent.update(input, 'abc')
  await fireEvent.update(input, '') // kosongkan kembali agar tombol aktif

  await fireEvent.click(getByText('Tambah'))
  await findByText((text) => text.includes('Tugas tidak boleh kosong'))
})


