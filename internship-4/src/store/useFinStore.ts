import { create } from 'zustand';
export type Theme = 'dark'|'light'|'contrast';
export type Asset = {symbol:string; name:string; price:number; change:number; changePct:number; color:string; sector:string};
export type Holding = {symbol:string; shares:number; avg:number};
const seed:Asset[]=[
 {symbol:'NVDA',name:'NVIDIA Corp.',price:138.25,change:4.18,changePct:3.12,color:'#76e3b1',sector:'Semiconductors'},
 {symbol:'AAPL',name:'Apple Inc.',price:242.84,change:-1.42,changePct:-0.58,color:'#77a9ff',sector:'Technology'},
 {symbol:'MSFT',name:'Microsoft Corp.',price:439.42,change:2.63,changePct:0.60,color:'#c9a6ff',sector:'Technology'},
 {symbol:'TSLA',name:'Tesla Inc.',price:352.97,change:9.41,changePct:2.74,color:'#ffbe7a',sector:'Automotive'},
 {symbol:'AMZN',name:'Amazon.com Inc.',price:227.63,change:1.08,changePct:0.48,color:'#ff8aa5',sector:'Consumer'},
 {symbol:'META',name:'Meta Platforms',price:612.10,change:-3.08,changePct:-0.50,color:'#7ed6ff',sector:'Technology'},
 {symbol:'SPY',name:'SPDR S&P 500 ETF',price:604.21,change:2.08,changePct:0.35,color:'#e8d47b',sector:'ETF'},
];
const holdings:Holding[]=[{symbol:'NVDA',shares:42,avg:112.40},{symbol:'AAPL',shares:80,avg:188.24},{symbol:'MSFT',shares:16,avg:391.18},{symbol:'TSLA',shares:22,avg:298.60}];
type Store={assets:Asset[]; holdings:Holding[]; watchlist:string[]; theme:Theme; selected:string; lastTick:string; setTheme:(theme:Theme)=>void; setSelected:(symbol:string)=>void; toggleWatch:(symbol:string)=>void; addHolding:(holding:Holding)=>void; removeHolding:(symbol:string)=>void};
export const useFinStore=create<Store>((set)=>({assets:seed,holdings,watchlist:['NVDA','AAPL','TSLA','AMZN','META'],theme:'dark',selected:'NVDA',lastTick:'09:41:18',setTheme:(theme)=>{document.documentElement.dataset.theme=theme;localStorage.setItem('fin-theme',theme);set({theme})},setSelected:(selected)=>set({selected}),toggleWatch:(symbol)=>set(s=>({watchlist:s.watchlist.includes(symbol)?s.watchlist.filter(x=>x!==symbol):[...s.watchlist,symbol]})),addHolding:(holding)=>set(s=>({holdings:[...s.holdings,holding]})),removeHolding:(symbol)=>set(s=>({holdings:s.holdings.filter(h=>h.symbol!==symbol)}))}));
export const tick=()=>{useFinStore.setState(s=>({assets:s.assets.map(a=>{const delta=(Math.random()-.48)*.36; const price=+(a.price+delta).toFixed(2); return {...a,price,change:+(a.change+delta).toFixed(2),changePct:+((a.change+delta)/price*100).toFixed(2)}}),lastTick:new Date().toLocaleTimeString('en-US',{hour12:false})}))};
