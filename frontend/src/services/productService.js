import API from "./api";

/* GET */
export const getProducts = () => API.get("/products");

/* CREATE */
export const createProduct = (data) => {
  console.log("KIRIM DATA:", data); // debug
  return API.post("/products", data);
};

/* UPDATE */
export const updateProduct = (id, data) =>
  API.put(`/products/${id}`, data);

/* DELETE */
export const deleteProduct = (id) =>
  API.delete(`/products/${id}`);

/* EXPORT PDF */
export const exportPDF = () =>
  window.open("http://localhost:5000/api/export/pdf", "_blank");

/* EXPORT XLSX */
export const exportXLSX = () =>
  window.open("http://localhost:5000/api/export/xlsx", "_blank");