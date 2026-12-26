import { index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.jsx"),
  route("tools", "routes/tools.jsx"),
  route("category/:id", "routes/category.jsx"),
  route("tools/:id", "routes/tool.jsx"),
  route("about", "routes/about.jsx"),
  route("privacy", "routes/privacy.jsx"),
  route("contact", "routes/contact.jsx"),
  route("404", "routes/not-found.jsx"),
  route("*", "routes/not-found.jsx", { id: "routes/catch-all" }),
];
