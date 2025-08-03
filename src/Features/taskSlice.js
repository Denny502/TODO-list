import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
  tasks: [],
};

const taskSlice = createSlice({
  name: 'task',
  initialState,
  reducers: {
    addTask: {
      reducer: (state, action) => {
        state.tasks.push(action.payload);
      },
      prepare: (description) => ({
        payload: {
          id: nanoid(),
          description,
          isDone: false,
        }
      })
    },
    toggleDone: (state, action) => {
      const task = state.tasks.find(t => t.id === action.payload);
      if (task) task.isDone = !task.isDone;
    },
    editTask: (state, action) => {
      const { id, description } = action.payload;
      const task = state.tasks.find(t => t.id === id);
      if (task) task.description = description;
    },
    filterTasks: (state, action) => {
      state.filter = action.payload;
    }
  }
});

export const { addTask, toggleDone, editTask } = taskSlice.actions;
export default taskSlice.reducer;