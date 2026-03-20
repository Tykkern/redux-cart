import { useDispatch } from "react-redux";
import { increment, decrement } from "../../redux/actions";
import "./CartItem.module.css"; 

export default function CartItem({ item }) {
  const dispatch = useDispatch();

  return (
    <div className="cart-item">
      <div className="title">{item.title}</div>

      <div className="controls">
        <button
          onClick={() => dispatch(decrement(item.id))}
          disabled={item.count <= 1}
        >
          –
        </button>

        <span className="count">{item.count}</span>

        <button
          onClick={() => dispatch(increment(item.id))}
          disabled={item.count >= 25}
        >
          +
        </button>
      </div>
    </div>
  );
}