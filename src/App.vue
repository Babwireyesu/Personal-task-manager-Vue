<template>
  <div class="container">
    <header class="header">
      <h1>✓ Task Baddy</h1>
      <p class="subtitle">Your personal task manager</p>
    </header>

    <div class="task-input-section">
      <form @submit.prevent="addTask">
        <div class="input-group">
          <input
            v-model="newTask"
            type="text"
            placeholder="✎ Add a new task..."
            class="task-input"
            maxlength="100"
          />
          <button type="submit" class="btn btn-add">➕ Add Task</button>
        </div>
      </form>
    </div>

    <div class="stats">
      <div class="stat-item">
        <span class="stat-label">Total</span>
        <span class="stat-value">{{ tasks.length }}</span>
      </div>
      <div class="stat-item">
        <span class="stat-label">Completed</span>
        <span class="stat-value completed-color">{{ completedCount }}</span>
      </div>
      <div class="stat-item">
        <span class="stat-label">Pending</span>
        <span class="stat-value pending-color">{{ tasks.length - completedCount }}</span>
      </div>
    </div>

    <div class="filters">
      <button
        @click="filter = 'all'"
        class="filter-btn"
        :class="{ active: filter === 'all' }"
      >
        All
      </button>
      <button
        @click="filter = 'active'"
        class="filter-btn"
        :class="{ active: filter === 'active' }"
      >
        Active
      </button>
      <button
        @click="filter = 'completed'"
        class="filter-btn"
        :class="{ active: filter === 'completed' }"
      >
        Completed
      </button>
    </div>

    <div class="task-list-section">
      <div v-if="filteredTasks.length === 0" class="empty-state">
        <p v-if="tasks.length === 0">🎯 No tasks yet. Add one to get started!</p>
        <p v-else>📭 No {{ filter }} tasks</p>
      </div>
      <div v-else class="task-list">
        <transition-group name="task-list" tag="div">
          <div
            v-for="task in filteredTasks"
            :key="task.id"
            class="task-item"
            :class="{ completed: task.completed }"
          >
            <div class="task-left">
              <div class="checkbox-wrapper">
                <input
                  type="checkbox"
                  class="task-checkbox"
                  :checked="task.completed"
                  @change="toggleTask(task.id)"
                />
                <span class="checkmark"></span>
              </div>
              <span class="task-text">{{ task.text }}</span>
            </div>
            <div class="task-actions">
              <button
                v-if="!task.completed"
                @click="toggleTask(task.id)"
                class="btn btn-complete"
              >
                ✓ Complete
              </button>
              <button @click="deleteTask(task.id)" class="btn btn-delete">
                🗑️ Delete
              </button>
            </div>
          </div>
        </transition-group>
      </div>
    </div>

    <div v-if="tasks.length > 0" class="footer">
      <button @click="clearCompleted" class="btn btn-clear">
        💫 Clear Completed
      </button>
    </div>
  </div>
</template>

<script>
export default {
  name: 'App',
  data() {
    return {
      newTask: '',
      tasks: [],
      nextId: 1,
      filter: 'all'
    }
  },
  computed: {
    completedCount() {
      return this.tasks.filter(task => task.completed).length
    },
    filteredTasks() {
      if (this.filter === 'active') {
        return this.tasks.filter(t => !t.completed)
      }
      if (this.filter === 'completed') {
        return this.tasks.filter(t => t.completed)
      }
      return this.tasks
    }
  },
  methods: {
    addTask() {
      if (this.newTask.trim()) {
        this.tasks.push({
          id: this.nextId++,
          text: this.newTask.trim(),
          completed: false
        })
        this.newTask = ''
        this.saveTasks()
      }
    },
    toggleTask(id) {
      const task = this.tasks.find(t => t.id === id)
      if (task) {
        task.completed = !task.completed
        this.saveTasks()
      }
    },
    deleteTask(id) {
      this.tasks = this.tasks.filter(t => t.id !== id)
      this.saveTasks()
    },
    clearCompleted() {
      if (confirm('Delete all completed tasks?')) {
        this.tasks = this.tasks.filter(t => !t.completed)
        this.saveTasks()
      }
    },
    saveTasks() {
      localStorage.setItem('tasks', JSON.stringify(this.tasks))
      localStorage.setItem('nextId', this.nextId)
    },
    loadTasks() {
      const saved = localStorage.getItem('tasks')
      const savedNextId = localStorage.getItem('nextId')
      if (saved) {
        this.tasks = JSON.parse(saved)
      }
      if (savedNextId) {
        this.nextId = parseInt(savedNextId)
      }
    }
  },
  mounted() {
    this.loadTasks()
  }
}
</script>

<style scoped>
* {
  transition: all 0.3s ease;
}

.container {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
  min-height: 100vh;
  background: #a8f0e0;
}

.header {
  text-align: center;
  color: #1a4d47;
  margin-bottom: 30px;
  padding: 30px 0 20px 0;
  animation: slideDown 0.6s ease-out;
}

.header h1 {
  font-size: 52px;
  margin: 0;
  font-weight: 700;
  letter-spacing: -1px;
}

.subtitle {
  font-size: 16px;
  margin: 12px 0 0 0;
  opacity: 0.7;
  font-weight: 500;
}

.task-input-section {
  background: rgba(255, 255, 255, 0.85);
  padding: 24px;
  border-radius: 16px;
  margin-bottom: 24px;
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.08);
  backdrop-filter: blur(10px);
  animation: slideUp 0.6s ease-out;
}

.input-group {
  display: flex;
  gap: 12px;
}

.task-input {
  flex: 1;
  padding: 14px 18px;
  border: 2px solid #7dd9cc;
  border-radius: 12px;
  font-size: 16px;
  background: white;
  font-weight: 500;
  transition: all 0.3s ease;
}

.task-input:focus {
  outline: none;
  border-color: #2c9f8f;
  box-shadow: 0 0 0 3px rgba(44, 159, 143, 0.1);
}

.task-input::placeholder {
  color: #a0d4cb;
  font-weight: 500;
}

.btn {
  padding: 14px 24px;
  border: none;
  border-radius: 12px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  white-space: nowrap;
}

.btn-add {
  background: linear-gradient(135deg, #4fc9b8 0%, #3db5a8 100%);
  color: white;
  box-shadow: 0 4px 12px rgba(79, 201, 184, 0.3);
}

.btn-add:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 20px rgba(79, 201, 184, 0.4);
}

.btn-add:active {
  transform: translateY(-1px);
}

.btn-complete {
  background: #4fc9b8;
  color: white;
  padding: 10px 16px;
  font-size: 14px;
  box-shadow: 0 2px 8px rgba(79, 201, 184, 0.2);
}

.btn-complete:hover {
  background: #3db5a8;
  transform: translateY(-2px);
}

.btn-delete {
  background: #ff6b6b;
  color: white;
  padding: 10px 16px;
  font-size: 14px;
  box-shadow: 0 2px 8px rgba(255, 107, 107, 0.2);
}

.btn-delete:hover {
  background: #ff5252;
  transform: translateY(-2px);
}

.btn-clear {
  background: rgba(79, 201, 184, 0.2);
  color: #2c9f8f;
  margin: 0 auto;
  display: block;
}

.btn-clear:hover {
  background: rgba(79, 201, 184, 0.3);
}

.stats {
  background: rgba(255, 255, 255, 0.85);
  padding: 20px;
  border-radius: 16px;
  display: flex;
  justify-content: space-around;
  margin-bottom: 20px;
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.08);
  backdrop-filter: blur(10px);
  animation: slideUp 0.6s ease-out 0.1s backwards;
}

.stat-item {
  text-align: center;
  flex: 1;
}

.stat-label {
  display: block;
  font-size: 13px;
  color: #7dd9cc;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: 8px;
}

.stat-value {
  display: block;
  font-size: 32px;
  font-weight: 700;
  color: #1a4d47;
}

.completed-color {
  color: #4fc9b8;
}

.pending-color {
  color: #ff8a65;
}

.filters {
  display: flex;
  gap: 10px;
  margin-bottom: 20px;
  justify-content: center;
  animation: slideUp 0.6s ease-out 0.2s backwards;
}

.filter-btn {
  padding: 10px 20px;
  border: 2px solid #7dd9cc;
  background: rgba(255, 255, 255, 0.6);
  color: #2c9f8f;
  border-radius: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  font-size: 14px;
}

.filter-btn:hover {
  background: rgba(79, 201, 184, 0.1);
}

.filter-btn.active {
  background: #4fc9b8;
  color: white;
  border-color: #4fc9b8;
  box-shadow: 0 4px 12px rgba(79, 201, 184, 0.3);
}

.task-list-section {
  background: rgba(255, 255, 255, 0.85);
  padding: 24px;
  border-radius: 16px;
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.08);
  backdrop-filter: blur(10px);
  animation: slideUp 0.6s ease-out 0.3s backwards;
  min-height: 200px;
}

.empty-state {
  text-align: center;
  padding: 60px 20px;
  color: #7dd9cc;
  font-size: 20px;
  font-weight: 500;
}

.task-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.task-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 18px;
  background: linear-gradient(135deg, #f0fdfb 0%, #e8faf5 100%);
  border-radius: 12px;
  border-left: 4px solid #4fc9b8;
  transition: all 0.3s ease;
  animation: slideIn 0.4s ease-out;
}

.task-item:hover {
  background: linear-gradient(135deg, #e8faf5 0%, #dff6f1 100%);
  transform: translateX(8px);
  box-shadow: 0 4px 12px rgba(79, 201, 184, 0.15);
}

.task-item.completed {
  opacity: 0.7;
  border-left-color: #ccc;
  background: linear-gradient(135deg, #f5f5f5 0%, #efefef 100%);
}

.task-left {
  display: flex;
  align-items: center;
  gap: 14px;
  flex: 1;
  min-width: 0;
}

.checkbox-wrapper {
  position: relative;
  flex-shrink: 0;
}

.task-checkbox {
  width: 24px;
  height: 24px;
  cursor: pointer;
  accent-color: #4fc9b8;
}

.checkmark {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  pointer-events: none;
}

.task-text {
  font-size: 16px;
  color: #1a4d47;
  font-weight: 500;
  transition: all 0.3s ease;
  word-break: break-word;
}

.task-item.completed .task-text {
  text-decoration: line-through;
  color: #999;
}

.task-actions {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  justify-content: flex-end;
  flex-shrink: 0;
}

.footer {
  margin-top: 24px;
  animation: slideUp 0.6s ease-out 0.4s backwards;
}

@keyframes slideDown {
  from {
    opacity: 0;
    transform: translateY(-20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateX(-20px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

.task-list-enter-active,
.task-list-leave-active {
  transition: all 0.3s ease;
}

.task-list-enter-from {
  opacity: 0;
  transform: translateX(-30px);
}

.task-list-leave-to {
  opacity: 0;
  transform: translateX(30px);
}

@media (max-width: 600px) {
  .container {
    padding: 16px;
  }

  .header h1 {
    font-size: 36px;
  }

  .input-group {
    flex-direction: column;
  }

  .task-actions {
    width: 100%;
    margin-top: 10px;
  }

  .btn-delete,
  .btn-complete {
    flex: 1;
  }

  .task-item {
    flex-direction: column;
    align-items: flex-start;
  }

  .stats {
    flex-direction: column;
    gap: 16px;
  }
}
</style>
