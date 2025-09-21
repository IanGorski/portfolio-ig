"use client";
import { useSpring, animated } from '@react-spring/web';
import { useState } from 'react';
import styles from './styles/SpringDemo.module.css';

export default function SpringDemo(){
  const [toggle,setToggle] = useState(false);
  const props = useSpring({ to:{ scale: toggle?1.08:1, rotateZ: toggle?3:0 }, config:{ tension:170, friction:14 } });
  return (
    <div className="flex justify-center py-10">
      <animated.button style={props} onClick={()=>setToggle(t=>!t)} className={styles.springDemoBtn}>
        {/* Botón sin texto */}
      </animated.button>
    </div>
  );
}