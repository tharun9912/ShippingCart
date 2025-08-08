import React, { useEffect, useState } from 'react'
import shopping_cart from "../shopping_cart .json";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Home from './Home';
import { use } from 'react';


const Shopping_cart = ({itemArr,decrement,increment,setNextstate}) => {
    const shopping_list = shopping_cart["cart"];
    const [cost,setCost] = useState(0);
    const [total,setTotal] = useState(null);
   
    useEffect(() => {
      const total = itemArr.reduce((acc,quantity,index) =>  
      { return acc+(quantity * shopping_list[index].price)},0)
        setCost(total);
    },[itemArr,shopping_list]);

   const notify = () =>
     {
         toast.success("payment completed");
     }

  return (
    <div>
          <h1 className=' font-bold ml-40 mt-10'>Your Shopping Cart</h1>
          <div className='flex flex-col'>
               {itemArr.map((quantity, index) =>
                     quantity > 0 ? (
               <div  className="flex flex-col  p-3 w-300 bg-amber-100 text-black rounded-lg m-5 ml-35" key={index} >
              {/* Top row: name on left, price on right */}
              <div className="flex justify-between items-center w-full ">
                <span className="font-semibold">{shopping_list[index].name}</span>
                <span className="font-bold mr-10">${shopping_list[index].price*(quantity)}</span>
              </div>  

              {/* Bottom row: quantity controls */}
              <div className="flex flex-row justify-end items-center gap-1 mt-2"> 
                <button
                  className="w-10 h-10 rounded-full bg-blue-600 text-white border"
                  onClick={() => decrement(index)}
                >
                  -
                </button>
                <span>{quantity}</span>
                <button
                  className="w-10 h-10 rounded-full bg-blue-600 text-white border"
                  onClick={() => increment(index)}
                >
                  +
                </button>
              </div>
            </div>
          ) : null
        )}
     </div>
     <div className='flex justify-end m-10 mr-60'>
          <span>Total :${cost}({itemArr.reduce((acc,num) => acc+num,0 )} items)</span>
     </div>
     <div className='flex flex-row-reverse gap-4 mr-40'>
        <button className='w-30 h-10 border-1 bg-blue-700 rounded-4xl' onClick={notify} >proceed to pay</button>
        <button className='w-30 h-10 border-1 bg-amber-100 rounded-4xl' onClick={() => setNextstate(false)}> {"<"} selected more </button>
     </div>
     <ToastContainer position="top-right" autoClose={3000} />
    </div>
  )
}

export default Shopping_cart;