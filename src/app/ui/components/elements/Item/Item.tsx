'use client';
import { useState } from 'react';
import Link from 'next/link';
import styles from './Item.module.css';

type ItemProps = {
  icon: string;
  title: string;
  text: string;
  redirectUrl: string;
};

const Item = ({ icon, title, text, redirectUrl }: ItemProps) => {
  return (
    <div className={styles.container}>
      <div className={styles.wrapper}>
        <div className={styles.icon}>
          <i className={`fa ${icon}`}></i>
        </div>
        <hr className={styles.separator} />
        <div className={styles.title}>
          <p className={styles.text}>{title}</p>
        </div>
        <div className={styles.hoverContent}>
          <Link href={redirectUrl} className={styles.redirect}>
            <div>{text}</div>
            <i className={`fa fa-circle-plus ${styles.circleIcon}`}></i>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Item;
