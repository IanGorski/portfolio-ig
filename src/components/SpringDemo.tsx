"use client";
import { useSpring, animated } from '@react-spring/web';
import { useState } from 'react';

export default function SpringDemo(){
  const [toggle,setToggle] = useState(false);
  const props = useSpring({ to:{ scale: toggle?1.08:1, rotateZ: toggle?3:0 }, config:{ tension:170, friction:14 } });
  return (
    <div className="flex justify-center py-10">
      <animated.button 
        style={props}
        onClick={()=>setToggle(t=>!t)} 
        className="px-8 py-4 rounded-lg font-semibold text-white shadow-lg bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 transition-all duration-200 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
      >
        Click spring
      </animated.button>
    </div>
  );
}