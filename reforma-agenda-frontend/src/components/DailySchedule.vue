
<script setup>
import { ref } from 'vue'
const props = defineProps({
  selectedDate: {
    type: Date,
    required: true,
  },
})

// Horários de funcionamento
const startHour = 8
const endHour = 21

// Lista de horários
const schedules = ref([])

// Gerar horários automaticamente
for (let hour = startHour; hour < endHour; hour++) {
  schedules.value.push({
    id: hour,
    time: `${String(hour).padStart(2, '0')}:00`,
    status: 'available',
    description: '',
  })
}
</script>

<template>
  <section class="daily-schedule">
    <header>
      <h2>Horários do dia</h2>
        <p>
         {{ props.selectedDate.toLocaleDateString('pt-BR') }}
        </p>
      <p>Selecione um horário para agendar um atendimento.</p>
    </header>

    <div class="schedule-list">
      <div
        v-for="schedule in schedules"
        :key="schedule.id"
        class="schedule-item"
      >
        <strong>{{ schedule.time }}</strong>

        <span v-if="schedule.status === 'available'" class="available">
          Disponível
        </span>

        <span v-else class="occupied">
          Ocupado
        </span>
      </div>
    </div>
  </section>
</template>

<style scoped>
.daily-schedule {
  background: white;
  padding: 24px;
  border-radius: 12px;
}

header h2 {
  margin-top: 0;
}

header p {
  color: #777;
  font-size: 14px;
}

.schedule-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: 20px;
}

.schedule-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 13px;
  background: #f5f6fa;
  border-radius: 8px;
}

.available {
  color: #15803d;
  font-size: 14px;
}

.occupied {
  color: #dc2626;
  font-size: 14px;
}
</style>
