import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import CartItem from '../CartItem/CartItem';
import styles from './Cart.module.css';

const Cart = () => {
  const items = useSelector((state) => state);
  const dispatch = useDispatch();

  const handleAdd = () => {
    const title = prompt('Введите название товара:');
    if (title && title.trim()) {
      dispatch({ type: 'ADD_ITEM', title: title.trim() });
    }
  };

  return (
    <div className={styles.cart}>
      <h1 className={styles.heading}>Корзина</h1>
      <div className={styles.list}>
        {items.map((item) => (
          <CartItem key={item.id} {...item} />
        ))}
      </div>
      <button className={styles.addBtn} onClick={handleAdd}>
        Добавить товар
      </button>
    </div>
  );
};

export default Cart;