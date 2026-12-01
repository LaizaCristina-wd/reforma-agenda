
<script setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <aside class="sidebar">
    <div class="brand">
      <h2>Reforma Agenda</h2>
      <span>Gestão de atendimentos</span>
    </div>

    <nav class="navigation">
      <RouterLink to="/" class="nav-link">
        <span>📅</span>
        Agenda
      </RouterLink>

      <RouterLink to="/clientes" class="nav-link">
        <span>👥</span>
        Clientes
      </RouterLink>

      <RouterLink to="/atendimentos" class="nav-link">
        <span>📋</span>
        Atendimentos
      </RouterLink>

      <RouterLink to="/configuracoes" class="nav-link">
        <span>⚙️</span>
        Configurações
      </RouterLink>
    </nav>

    <div class="sidebar-footer">
      <span>Sistema de agenda</span>
      <small>Versão 1.0</small>
    </div>
  </aside>
</template>

<style scoped>
.sidebar {
  width: 250px;
  min-height: 100vh;
  padding: 24px 16px;
  background: #172033;
  color: white;
  display: flex;
  flex-direction: column;
}

.brand {
  margin-bottom: 40px;
}

.brand h2 {
  font-size: 20px;
  margin: 0 0 6px;
}

.brand span,
.sidebar-footer {
  color: #aab4c5;
  font-size: 13px;
}

.navigation {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.nav-link {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  color: #d5dbea;
  text-decoration: none;
  border-radius: 8px;
}

.nav-link:hover,
.nav-link.router-link-active {
  background: #2d3b55;
  color: white;
}

.sidebar-footer {
  margin-top: auto;
  display: flex;
  flex-direction: column;
  gap: 5px;
}
</style>
