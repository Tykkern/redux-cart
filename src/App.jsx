import { Provider } from "react-redux";
import { store } from "./redux/store";
import Cart from "./components/Cart/Cart";
import "./index.css";

function App() {
  return (
    <Provider store={store}>
      <Cart />
    </Provider>
  );
}

export default App;