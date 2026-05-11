import React from 'react';
import { useDispatch } from 'react-redux';
import styles from './CartItem.module.css';

const CartItem = ({ id, title, count }) => {
  const dispatch = useDispatch();

  return (
    <div className={styles.item}>
      <span className={styles.title}>{title}</span>
      <div className={styles.controls}>
        <button
          className={styles.btn}
          onClick={() => dispatch({ type: 'INCREMENT', id })}
        >
          +
        </button>
        <span className={styles.count}>{count}</span>
        <button
          className={styles.btn}
          onClick={() => dispatch({ type: 'DECREMENT', id })}
        >
          -
        </button>
      </div>
    </div>
  );
};

export default CartItem;