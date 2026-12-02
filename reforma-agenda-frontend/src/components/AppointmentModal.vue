<script setup>
import { ref, watch} from 'vue'

const clientName = ref('')
const phone = ref('')
const appointmentType = ref('')
const description = ref('')
const props = defineProps({
  selectedDate: {
    type: Date,
    required: true,
  },
  selectedTime: {
    type: String,
    required: true,
  },
  appointment: {
    type: Object,
    default: null,
  },
})
watch(
  () => props.appointment,
  (appointment) => {
    clientName.value = appointment?.clientName || ''
    phone.value = appointment?.phone || ''
    appointmentType.value = appointment?.type || ''
    description.value = appointment?.description || ''
  },
  { immediate: true },
)
const emit = defineEmits(['close', 'save'])
function saveAppointment() {
  emit('save', {
    clientName: clientName.value,
    phone: phone.value,
    type: appointmentType.value,
    description: description.value,
  })
}
</script>

<template>
  <div class="modal-overlay" @click.self="emit('close')">
    <section class="modal-content">
      <header class="modal-header">
        <div>
          <h2>Novo atendimento</h2>
          <p>Preencha os dados do cliente e do atendimento.</p>
        </div>

        <button class="close-button" @click="emit('close')">×</button>
      </header>

      <div class="appointment-info">
        <strong>Data:</strong>
        {{ selectedDate.toLocaleDateString('pt-BR') }}

        <span>•</span>

        <strong>Horário:</strong>
        {{ selectedTime }}
      </div>

      <form @submit.prevent="saveAppointment">
        <label>Nome do cliente</label>
        <input v-model="clientName" type="text" placeholder="Digite o nome do cliente" required />

        <label>Telefone</label>
        <input v-model="phone" type="tel" placeholder="(00) 00000-0000" />

        <label>Tipo de atendimento</label>
        <select v-model="appointmentType" required>
          <option value="" disabled selected>Selecione uma opção</option>
          <option value="visita">Visita técnica</option>
          <option value="orcamento">Avaliação / orçamento</option>
          <option value="outro">Outro</option>
        </select>

        <label>Observações</label>
        <textarea placeholder="Descreva o atendimento..."></textarea>

        <footer class="modal-actions">
          <button type="button" class="cancel-button" @click="emit('close')">Cancelar</button>

          <button type="submit" class="save-button">Salvar agendamento</button>
        </footer>
      </form>
    </section>
  </div>
</template>

<style scoped>
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgb(0 0 0 / 45%);
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
  z-index: 1000;
}

.modal-content {
  width: 100%;
  max-width: 520px;
  max-height: 90vh;
  overflow-y: auto;
  background: white;
  border-radius: 14px;
  padding: 28px;
  color: #172033;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 20px;
}

.modal-header h2 {
  margin: 0 0 6px;
}

.modal-header p {
  margin: 0;
  color: #777;
  font-size: 14px;
}

.close-button {
  border: none;
  background: transparent;
  font-size: 28px;
  cursor: pointer;
}

.appointment-info {
  padding: 14px;
  background: #f1f5f9;
  border-radius: 8px;
  margin-bottom: 22px;
  font-size: 14px;
}

form {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

label {
  font-weight: 600;
  font-size: 14px;
}

input,
select,
textarea {
  width: 100%;
  padding: 11px;
  border: 1px solid #d1d5db;
  border-radius: 7px;
  font: inherit;
  margin-bottom: 10px;
}

textarea {
  min-height: 90px;
  resize: vertical;
}

.modal-actions {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 12px;
}

.modal-actions button {
  padding: 11px 16px;
  border: none;
  border-radius: 7px;
  cursor: pointer;
}

.cancel-button {
  background: #e5e7eb;
}

.save-button {
  background: #2563eb;
  color: white;
}
</style>
