import { createSlice } from "@reduxjs/toolkit";
import { slugify } from "@/lib/slugify";
import { matchesTag } from "@/lib/tags";

const initialState = {
  items: [
    {
      id: "1",
      title: "Impact of LLMs on education",
      description: "Exploring how large language models reshape learning.",
      tags: ["AI", "Education"],
      status: "in-progress",
      body: "",
    },
    {
      id: "2",
      title: "Renewable energy adoption 2026",
      description: "Trends and barriers in global solar and wind uptake.",
      tags: ["Energy"],
      status: "completed",
      body: "",
    },
    {
      id: "3",
      title: "Remote work productivity",
      description: "Measuring output across distributed engineering teams.",
      tags: ["AI", "Remote"],
      status: "in-progress",
      body: "",
    },
    {
      id: "4",
      title: "Urban air quality sensors",
      description: "Low-cost sensor networks for city-scale monitoring.",
      tags: ["Environment", "energy"],
      status: "completed",
      body: "",
    },
  ],
  search: "",
  status: "all",
  tag: "all",
};

const researchSlice = createSlice({
  name: "research",
  initialState,
  reducers: {
    setSearch(state, action) {
      state.search = action.payload;
    },
    setStatus(state, action) {
      state.status = action.payload;
    },
    setTagFilter(state, action) {
      state.tag = action.payload;
    },
    addResearch(state, action) {
      const { title, tags } = action.payload;
      state.items.unshift({
        id: slugify(title),
        title,
        tags: tags ?? [],
        description: "",
        status: "in-progress",
        body: "",
      });
    },
    updateTitle(state, action) {
      const { id, title } = action.payload;
      const item = state.items.find((i) => i.id === id);
      if (item) {
        item.title = title;
      }
    },
    updateTags(state, action) {
      const { id, tags } = action.payload;
      const item = state.items.find((i) => i.id === id);
      if (item) {
        item.tags = tags;
      }
    },
    updateBody(state, action) {
      const { id, body } = action.payload;
      const item = state.items.find((i) => i.id === id);
      if (item) {
        item.body = body;
      }
    },
    setItemStatus(state, action) {
      const { id, status } = action.payload;
      const item = state.items.find((i) => i.id === id);
      if (item) {
        item.status = status;
      }
    },
  },
});

export const {
  setSearch,
  setStatus,
  setTagFilter,
  addResearch,
  updateTitle,
  updateTags,
  updateBody,
  setItemStatus,
} = researchSlice.actions;

export const selectFilteredResearch = (state) => {
  const { items, search, status, tag } = state.research;
  const query = search.trim().toLowerCase();

  return items.filter((item) => {
    const matchesStatus = status === "all" || item.status === status;
    const matchesSearch =
      query === "" ||
      item.title.toLowerCase().includes(query) ||
      item.description.toLowerCase().includes(query);
    return matchesStatus && matchesSearch && matchesTag(item, tag);
  });
};

export const selectResearchById = (id) => (state) =>
  state.research.items.find((item) => item.id === id);

export default researchSlice.reducer;
