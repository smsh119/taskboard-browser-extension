import { useTasks } from './hooks/useTasks';
import { Header } from './components/Header';
import { TaskInput } from './components/TaskInput';
import { FilterBar } from './components/FilterBar';
import { TaskList } from './components/TaskList';

function App() {
  const {
    tasks,
    filter,
    setFilter,
    isLoading,
    completedCount,
    totalCount,
    addTask,
    toggleTask,
    deleteTask,
    clearCompleted,
  } = useTasks();

  return (
    <div className="flex flex-col w-[380px] h-[560px] overflow-hidden bg-[#0d0d12]" style={{ backgroundImage: 'radial-gradient(ellipse 60% 40% at 50% -10%, rgba(124, 58, 237, 0.12) 0%, transparent 70%)' }}>
      <Header completedCount={completedCount} totalCount={totalCount} />

      <div className="flex-1 flex flex-col overflow-hidden px-[14px] pb-[14px] gap-2">
        <TaskInput onAdd={addTask} />
        <FilterBar
          filter={filter}
          onFilterChange={setFilter}
          completedCount={completedCount}
          onClearCompleted={clearCompleted}
        />
        <TaskList
          tasks={tasks}
          filter={filter}
          onToggle={toggleTask}
          onDelete={deleteTask}
          isLoading={isLoading}
        />
      </div>
    </div>
  );
}

export default App;
