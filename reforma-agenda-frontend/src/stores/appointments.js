
import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useAppointmentsStore = defineStore('appointments', () => {
  const appointments = ref([])

  function addAppointment(formData, selectedDate, selectedTime) {
    appointments.value.push({
      id: Date.now(),
      date: new Date(selectedDate),
      time: selectedTime,
      ...formData,
      status: 'occupied',
    })
  }

  function updateAppointment(id, formData) {
    appointments.value = appointments.value.map((appointment) => {
      if (appointment.id === id) {
        return {
          ...appointment,
          ...formData,
        }
      }

      return appointment
    })
  }

  return {
    appointments,
    addAppointment,
    updateAppointment,
  }
})
