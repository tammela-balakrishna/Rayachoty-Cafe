import {create} from "zustand";import {persist} from "zustand/middleware";import {menu} from "@/data/menu";
type Cart={q:Record<string,number>;change:(id:string,delta:number)=>void;clear:()=>void};
export const useCart=create<Cart>()(persist(set=>({q:{},change:(id,delta)=>set(s=>{const q={...s.q};const n=Math.min(99,(q[id]||0)+delta);if(n<=0)delete q[id];else if(menu.some(p=>p.id===id))q[id]=n;return {q}}),clear:()=>set({q:{}})}),{name:"rayachoty-cart"}));
export const lines=(q:Record<string,number>)=>menu.filter(p=>Number.isInteger(q[p.id])&&q[p.id]>0&&q[p.id]<=99).map(p=>({...p,qty:q[p.id]}));
export const money=(n:number)=>"₹"+n.toFixed(2);
