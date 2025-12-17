import { createSlice } from "@reduxjs/toolkit";

const pollSlice = createSlice({
  name: "poll",
  initialState: {
    question: null,
    participants: [],
    pollActive: false,
    kicked: false,
    timeLeft: 0, // ⏳ ADD THIS
  },
  reducers: {
    setQuestion: (state, action) => {
      state.question = action.payload;
    },
    setParticipants: (state, action) => {
      state.participants = action.payload;
    },
    setPollActive: (state, action) => {
      state.pollActive = action.payload;
    },
    setKicked: (state) => {
      state.kicked = true;
    },
    setTimeLeft: (state, action) => {
      state.timeLeft = action.payload;
    },
  },
});

export const {
  setQuestion,
  setParticipants,
  setPollActive,
  setKicked,
  setTimeLeft, // 👈 EXPORT
} = pollSlice.actions;

export default pollSlice.reducer;
