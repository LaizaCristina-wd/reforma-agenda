<script setup>
import { ref } from 'vue'
import CalendarPanel from '../components/CalendarPanel.vue'
import DailySchedule from '../components/DailySchedule.vue'
import AppointmentModal from '../components/AppointmentModal.vue'
const selectedDate = ref(new Date())
const selectedTime = ref(null)
const isModalOpen = ref(false)
const appointments = ref([])

function saveAppointment(formData) {
  const newAppointment = {
    id: Date.now(),
    date: selectedDate.value,
    time: selectedTime.value,
    ...formData,
    status: 'occupied',
  }

  appointments.value.push(newAppointment)

  isModalOpen.value = false
}
function openAppointmentModal(time) {
  selectedTime.value = time
  isModalOpen.value = true
}

function closeAppointmentModal() {
  isModalOpen.value = false
}
</script>

<template>
  <main class="agenda">
    <header class="agenda-header">
      <div>
        <h1>Minha Agenda</h1>
        <p>Organize seus atendimentos e visitas técnicas.</p>
      </div>

      <button class="new-appointment">+ Novo atendimento</button>
    </header>
    <section class="agenda-content">
      <div class="calendar">
        <CalendarPanel @date-selected="selectedDate = $event" />
        <p>
          Data selecionada:
          {{ selectedDate.toLocaleDateString('pt-BR') }}
        </p>
      </div>

      <div class="appointments">
        <DailySchedule :selectedDate="selectedDate" 
        :appointments="appointments"
        @time-selected="openAppointmentModal" />
      </div>
    </section>
    <AppointmentModal
      v-if="isModalOpen"
      :selected-date="selectedDate"
      :selected-time="selectedTime"
      @close="closeAppointmentModal"
      @save="saveAppointment"
    />
  </main>
</template>

<style scoped>
.agenda {
  padding: 32px;
}

.agenda-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 32px;
}

.agenda-header h1 {
  margin: 0;
}

.agenda-header p {
  color: #777;
}

.new-appointment {
  padding: 12px 18px;
  border: none;
  border-radius: 8px;
  background: #2563eb;
  color: white;
  cursor: pointer;
}

.agenda-content {
  display: grid;
  grid-template-columns: 1.5fr 1fr;
  gap: 24px;
}

.calendar,
.appointments {
  min-height: 300px;
  padding: 24px;
  border: 1px solid #ddd;
  border-radius: 12px;
}
</style>
