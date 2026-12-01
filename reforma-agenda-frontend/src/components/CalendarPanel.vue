<script setup>
import { ref, computed } from 'vue'
const emit = defineEmits(['date-selected'])
// Data que estamos visualizando, cria estado reativo, quando mudamos o mês, a data muda e o calendário é atualizado
const currentDate = ref(new Date())

// Dia selecionado
const selectedDate = ref(new Date())

// Nome do mês e ano Cria um valor calculado automaticamente a partir de outros estados. Quando o mês muda, o título é atualizado.
const monthYear = computed(() => {
  return currentDate.value.toLocaleDateString('pt-BR', {
    month: 'long',
    year: 'numeric',
  })
})

// Dias da semana
const weekdays = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb']

// Dias exibidos no calendário
const calendarDays = computed(() => {
  const year = currentDate.value.getFullYear()
  const month = currentDate.value.getMonth()

  const firstDay = new Date(year, month, 1).getDay()
  const lastDay = new Date(year, month + 1, 0).getDate()

  const days = []

  // Espaços antes do primeiro dia do mês
  for (let i = 0; i < firstDay; i++) {
    days.push(null)
  }

  // Dias do mês
  for (let day = 1; day <= lastDay; day++) {
    days.push(day)
  }

  return days
})

// Avançar ou voltar mês
function changeMonth(amount) {
  currentDate.value = new Date(
    currentDate.value.getFullYear(),
    currentDate.value.getMonth() + amount,
    1,
  )
}

// Selecionar dia
function selectDay(day) {
  if (!day) return

  selectedDate.value = new Date(
    currentDate.value.getFullYear(),
    currentDate.value.getMonth(),
    day,
  )
  emit('date-selected', selectedDate.value)
}
</script>

<template>
  <section class="calendar-panel">
    <header class="calendar-header">
      <h2>{{ monthYear }}</h2>

      <div class="month-navigation">
        <button @click="changeMonth(-1)">‹</button>
        <button @click="changeMonth(1)">›</button>
      </div>
    </header>

    <div class="calendar-grid">
      <div
        v-for="weekday in weekdays"
        :key="weekday"
        class="weekday"
      >
        {{ weekday }}
      </div>

      <button
        v-for="(day, index) in calendarDays"
        :key="index"
        class="calendar-day"
        :class="{
          selected:
            day &&
            selectedDate.getDate() === day &&
            selectedDate.getMonth() === currentDate.getMonth() &&
            selectedDate.getFullYear() === currentDate.getFullYear(),
        }"
        :disabled="!day"
        @click="selectDay(day)"
      >
        {{ day }}
      </button>
    </div>
  </section>
</template>

<style scoped>
.calendar-panel {
  padding: 24px;
  background: white;
  border-radius: 12px;
}

.calendar-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
}

.calendar-header h2 {
  margin: 0;
  text-transform: capitalize;
  font-size: 20px;
}

.month-navigation {
  display: flex;
  gap: 8px;
}

.month-navigation button {
  width: 34px;
  height: 34px;
  border: 1px solid #ddd;
  border-radius: 6px;
  background: white;
  cursor: pointer;
  font-size: 20px;
}

.calendar-grid {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 8px;
}

.weekday {
  text-align: center;
  color: #777;
  font-size: 13px;
  padding: 8px 0;
}

.calendar-day {
  min-height: 40px;
  border: none;
  border-radius: 8px;
  background: transparent;
  cursor: pointer;
}

.calendar-day:hover:not(:disabled) {
  background: #e8efff;
}

.calendar-day.selected {
  background: #2563eb;
  color: white;
}

.calendar-day:disabled {
  cursor: default;
}
</style>
