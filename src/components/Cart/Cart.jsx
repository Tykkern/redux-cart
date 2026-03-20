import { useSelector, useDispatch } from "react-redux";
import { addProduct } from "../../redux/actions";
import CartItem from "../CartItem/CartItem";

export default function Cart() {
  const cart = useSelector((state) => state);
  const dispatch = useDispatch();

  const handleAddProduct = () => {
    const title = prompt("Введите название товара:", "");
    if (title && title.trim()) {
      dispatch(addProduct(title.trim()));
    }
  };

  return (
    <div className="cart-container">
      <h1>Корзина</h1>

      <button className="add-btn" onClick={handleAddProduct}>
        + Добавить товар
      </button>

      <div className="cart-list">
        {cart.length === 0 ? (
          <p>Корзина пуста</p>
        ) : (
          cart.map((item) => <CartItem key={item.id} item={item} />)
        )}
      </div>

      <div className="total">
        Всего позиций: <strong>{cart.length}</strong>
      </div>
    </div>
  );
}