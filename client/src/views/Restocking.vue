<template>
  <div class="restocking">
    <div class="page-header">
      <h2>Restocking Recommendations</h2>
      <p>Purchase order recommendations based on current stock levels and budget ceiling</p>
    </div>

    <!-- Budget input -->
    <div class="card budget-card">
      <div class="budget-row">
        <label class="budget-label">Budget Ceiling</label>
        <div class="budget-input-group">
          <span class="currency-symbol">$</span>
          <input
            v-model.number="budgetInput"
            type="number"
            min="0"
            step="1000"
            placeholder="No limit"
            class="budget-input"
            @keyup.enter="applyBudget"
          />
          <button class="btn-apply" @click="applyBudget">Apply</button>
          <button v-if="activeBudget" class="btn-clear" @click="clearBudget">Clear</button>
        </div>
        <span v-if="activeBudget" class="budget-active">
          Showing items within ${{ formatNumber(activeBudget) }}
        </span>
      </div>
    </div>

    <div v-if="loading" class="loading">Loading recommendations...</div>
    <div v-else-if="error" class="error">{{ error }}</div>
    <div v-else>
      <!-- Stats -->
      <div class="stats-grid">
        <div class="stat-card danger">
          <div class="stat-label">Items to Restock</div>
          <div class="stat-value">{{ items.length }}</div>
        </div>
        <div class="stat-card warning">
          <div class="stat-label">Critical (Out of Stock)</div>
          <div class="stat-value">{{ criticalCount }}</div>
        </div>
        <div class="stat-card info">
          <div class="stat-label">Total Restock Cost</div>
          <div class="stat-value">${{ formatNumber(totalCost) }}</div>
        </div>
        <div class="stat-card success">
          <div class="stat-label">{{ activeBudget ? 'Within Budget' : 'High Priority' }}</div>
          <div class="stat-value">{{ activeBudget ? items.length : highPriorityCount }}</div>
        </div>
      </div>

      <!-- Table -->
      <div class="card">
        <div class="card-header">
          <h3 class="card-title">Recommended Orders ({{ items.length }})</h3>
        </div>
        <div v-if="items.length === 0" class="empty-state">
          <p>No items need restocking with the current filters{{ activeBudget ? ' and budget' : '' }}.</p>
        </div>
        <div v-else class="table-container">
          <table>
            <thead>
              <tr>
                <th>Priority</th>
                <th>SKU</th>
                <th>Name</th>
                <th>Category</th>
                <th>Warehouse</th>
                <th>On Hand</th>
                <th>Reorder Point</th>
                <th>Gap</th>
                <th>Unit Cost</th>
                <th>Restock Cost</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="item in items" :key="item.id">
                <td>
                  <span :class="priorityClass(item.priority)">{{ item.priority }}</span>
                </td>
                <td><code class="sku">{{ item.sku }}</code></td>
                <td>{{ item.name }}</td>
                <td>{{ item.category }}</td>
                <td>{{ item.warehouse }}</td>
                <td :class="{ 'stock-zero': item.quantity_on_hand === 0 }">{{ item.quantity_on_hand }}</td>
                <td>{{ item.reorder_point }}</td>
                <td class="gap-value">+{{ item.gap }}</td>
                <td>${{ item.unit_cost.toFixed(2) }}</td>
                <td class="restock-cost">${{ formatNumber(item.restock_cost) }}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Running total -->
        <div v-if="items.length > 0" class="running-total">
          <span>{{ items.length }} items selected</span>
          <span class="total-divider">·</span>
          <span>Total: <strong>${{ formatNumber(totalCost) }}</strong></span>
          <span v-if="activeBudget" class="budget-remaining">
            · Remaining budget: <strong>${{ formatNumber(activeBudget - totalCost) }}</strong>
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, computed, watch, onMounted } from 'vue'
import { api } from '../api'
import { useFilters } from '../composables/useFilters'

export default {
  name: 'Restocking',
  setup() {
    const { selectedLocation, selectedCategory, getCurrentFilters } = useFilters()

    const loading = ref(true)
    const error = ref(null)
    const items = ref([])
    const budgetInput = ref(null)
    const activeBudget = ref(null)

    const criticalCount = computed(() => items.value.filter(i => i.priority === 'critical').length)
    const highPriorityCount = computed(() => items.value.filter(i => i.priority === 'critical' || i.priority === 'high').length)
    const totalCost = computed(() => items.value.reduce((sum, i) => sum + i.restock_cost, 0))

    const loadData = async () => {
      try {
        loading.value = true
        error.value = null
        const filters = getCurrentFilters()
        if (activeBudget.value) filters.budget = activeBudget.value
        items.value = await api.getRestocking(filters)
      } catch (err) {
        error.value = 'Failed to load restocking data: ' + err.message
      } finally {
        loading.value = false
      }
    }

    const applyBudget = () => {
      activeBudget.value = budgetInput.value > 0 ? budgetInput.value : null
      loadData()
    }

    const clearBudget = () => {
      budgetInput.value = null
      activeBudget.value = null
      loadData()
    }

    const priorityClass = (priority) => {
      if (priority === 'critical') return 'badge danger'
      if (priority === 'high') return 'badge warning'
      return 'badge medium'
    }

    const formatNumber = (num) =>
      num.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

    watch([selectedLocation, selectedCategory], loadData)
    onMounted(loadData)

    return {
      loading, error, items,
      budgetInput, activeBudget,
      criticalCount, highPriorityCount, totalCost,
      applyBudget, clearBudget, priorityClass, formatNumber
    }
  }
}
</script>

<style scoped>
.restocking { padding: 0; }

.budget-card { margin-bottom: 1.25rem; }

.budget-row {
  display: flex;
  align-items: center;
  gap: 1rem;
  flex-wrap: wrap;
}

.budget-label {
  font-size: 0.875rem;
  font-weight: 600;
  color: #475569;
  white-space: nowrap;
}

.budget-input-group {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.currency-symbol {
  font-size: 0.938rem;
  color: #64748b;
  font-weight: 600;
}

.budget-input {
  width: 160px;
  padding: 0.4rem 0.75rem;
  border: 1px solid #cbd5e1;
  border-radius: 6px;
  font-size: 0.875rem;
  color: #0f172a;
  outline: none;
  transition: border-color 0.2s;
}

.budget-input:focus { border-color: #3b82f6; box-shadow: 0 0 0 3px rgba(59,130,246,0.1); }

.btn-apply {
  padding: 0.4rem 1rem;
  background: #2563eb;
  color: white;
  border: none;
  border-radius: 6px;
  font-size: 0.875rem;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.2s;
}
.btn-apply:hover { background: #1d4ed8; }

.btn-clear {
  padding: 0.4rem 0.75rem;
  background: white;
  color: #64748b;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  font-size: 0.875rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
}
.btn-clear:hover { border-color: #cbd5e1; color: #0f172a; }

.budget-active {
  font-size: 0.813rem;
  color: #2563eb;
  font-weight: 600;
  background: #eff6ff;
  padding: 0.25rem 0.75rem;
  border-radius: 999px;
}

.sku {
  font-family: monospace;
  font-size: 0.813rem;
  background: #f1f5f9;
  padding: 0.125rem 0.375rem;
  border-radius: 4px;
  color: #475569;
}

.stock-zero { color: #dc2626; font-weight: 700; }

.gap-value { color: #059669; font-weight: 600; }

.restock-cost { font-weight: 600; color: #0f172a; }

.running-total {
  margin-top: 1rem;
  padding: 0.75rem 1rem;
  background: #f8fafc;
  border-top: 1px solid #e2e8f0;
  border-radius: 0 0 8px 8px;
  font-size: 0.875rem;
  color: #475569;
  display: flex;
  gap: 0.5rem;
  align-items: center;
}

.total-divider { color: #cbd5e1; }

.budget-remaining { color: #059669; }

.empty-state {
  padding: 2rem;
  text-align: center;
  color: #64748b;
  font-size: 0.938rem;
}

.badge.medium {
  background: #fef9c3;
  color: #854d0e;
}
</style>
