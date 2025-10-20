import { createRoot } from "react-dom/client";
import "./index.css";
import { AppRouter } from "./pages";
import { ToastProvider } from "./context/toast-context";
import { ToastContainer } from "./components/Toast";
import { AuthProvider } from "./context/auth-context";
import { BlogProvider } from "./context/blog-context";
import "./i18n";
import { ApolloProvider } from "@apollo/client/react";
import { ApolloClient } from "@apollo/client";
import { HttpLink } from "@apollo/client";
import { InMemoryCache } from "@apollo/client";
console.log(import.meta.env.VITE_API_URL);
const httpLink = new HttpLink({
  uri: `${import.meta.env.VITE_API_URL}`,
});


const client = new ApolloClient({
  link: httpLink,
  cache: new InMemoryCache(),
});
export default client;
createRoot(document.getElementById("root")!).render(
  <ApolloProvider client={client}>
 <AuthProvider>
    <BlogProvider>
      <ToastProvider>
        <AppRouter />
        <ToastContainer />
      </ToastProvider>
    </BlogProvider>
  </AuthProvider>
  </ApolloProvider>
);
