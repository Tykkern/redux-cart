export const increment = (id) => ({
  type: "INCREMENT",
  payload: id,
});

export const decrement = (id) => ({
  type: "DECREMENT",
  payload: id,
});

export const addProduct = (title) => ({
  type: "ADD_PRODUCT",
  payload: title,
});

export const removeProduct = (id) => ({
  type: "REMOVE_PRODUCT",
  payload: id,
});