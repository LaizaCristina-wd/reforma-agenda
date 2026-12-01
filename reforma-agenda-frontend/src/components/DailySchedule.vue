<script setup>
import { ref, computed } from 'vue'
const props = defineProps({
  selectedDate: {
    type: Date,
    required: true,
  },
  appointments: {
  type: Array,
  default: () => [],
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
const emit = defineEmits(['time-selected'])
function selectSchedule(schedule) {
  if (schedule.status !== 'available') return

  emit('time-selected', schedule.time)
}
const updatedSchedules = computed(() => {
  return schedules.value.map((schedule) => {
    const appointment = props.appointments.find((item) => {
      return (
        item.time === schedule.time &&
        item.date.toDateString() === props.selectedDate.toDateString()
      )
    })

    return {
      ...schedule,
      status: appointment ? 'occupied' : 'available',
    }
  })
})

const expandedSchedule = ref(null)
function toggleDetails(scheduleId) {
  if (expandedSchedule.value === scheduleId) {
    expandedSchedule.value = null
  } else {
    expandedSchedule.value = scheduleId
  }
}

function toggleSchedule(schedule) {
  if (schedule.status === 'available') {
    schedule.status = 'occupied'
  } else {
    schedule.status = 'available'
  }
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
      <div v-for="schedule in updatedSchedules" :key="schedule.id">
        <div class="schedule-item" @click="selectSchedule(schedule)">
          <strong>{{ schedule.time }}</strong>

          <span v-if="schedule.status === 'available'" class="available"> Disponível </span>

          <span v-else class="occupied"> Ocupado </span>

          <span
            class="arrow"
            :class="{ rotated: expandedSchedule === schedule.id }"
            @click.stop="toggleDetails(schedule.id)"
          >
            ⌄
          </span>
        </div>

        <div v-if="expandedSchedule === schedule.id" class="schedule-details">
          <p>Detalhes do horário</p>

          <p>
            Status:
            {{ schedule.status === 'available' ? 'Disponível' : 'Ocupado' }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.schedule-item.disabled {
  opacity: 0.65;
  cursor: not-allowed;
}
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
.arrow {
  font-size: 20px;
  color: #64748b;
  transition: transform 0.2s ease;
}

.arrow.rotated {
  transform: rotate(180deg);
}

.schedule-details {
  padding: 16px;
  background: #eef2ff;
  border-radius: 0 0 8px 8px;
  font-size: 14px;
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
