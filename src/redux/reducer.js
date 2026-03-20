const defaultState = [
  { id: 1, title: "Велосипед", count: 5 },
  { id: 2, title: "Самокат", count: 4 },
  { id: 3, title: "Гантели", count: 7 },
  { id: 4, title: "Ракетки", count: 1 },
];

export const cartReducer = (state = defaultState, action) => {
  switch (action.type) {
    case "INCREMENT": {
      return state.map((item) =>
        item.id === action.payload
          ? { ...item, count: Math.min(item.count + 1, 25) }
          : item
      );
    }

    case "DECREMENT": {
      return state
        .map((item) =>
          item.id === action.payload
            ? { ...item, count: Math.max(item.count - 1, 0) }
            : item
        )
        .filter((item) => item.count > 0);
    }

    case "ADD_PRODUCT": {
      const newId = state.length > 0 ? Math.max(...state.map((i) => i.id)) + 1 : 1;
      const newItem = {
        id: newId,
        title: action.payload.trim() || "Без названия",
        count: 1,
      };
      return [...state, newItem];
    }

    case "REMOVE_PRODUCT": {
      return state.filter((item) => item.id !== action.payload);
    }

    default:
      return state;
  }
};