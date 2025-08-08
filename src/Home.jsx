import React, { useState } from 'react'
import shopping_cart from "../shopping_cart .json";
import Shopping_cart from './Shopping_cart';
import Navbar from './Navbar';
const Home = () => {

    const shopping_list =  shopping_cart["cart"];
    const cartArr =  Array(40).fill(0);
    const [isadded,setIsadded] = useState(false) ;
    const [addedIndexes,setAddedindexes] =  useState([]);
    const [itemArr,setItemArr] = useState(cartArr);
    const [nextstate,setNextstate]= useState(false);

    function addCart(index)
    {
        setIsadded(true);
        const updated = [...addedIndexes,index];
        setAddedindexes(updated);
    }
    function increment(index)
    {
        const updated= [...itemArr];
        updated[index] +=1;
        setItemArr(updated);
    }
    function decrement(index)
    {
        const updated = [...itemArr];
        if(updated[index]>0)
        {
            updated[index] -=1;
            setItemArr(updated);
        }
    }
    function changeContent()
    {
        setNextstate(true);
    }
  return (
    <div>
        <Navbar itemArr={itemArr}/>
        { nextstate ? <Shopping_cart itemArr = {itemArr} decrement = {decrement} increment= {increment} setNextstate={setNextstate}/> :
        
          <div className='grid grid-cols-4 gap-5 mt-5 ml-20 '>
           {
              shopping_list.map((item,index) => (
              <div className='flex flex-col gap-4 m-5' key={index}>
                <div className=' flex flex-col w-45 h-45 border-1 rounded-4xl p-10'>
                    <span className='font-bold'>{item.name}</span>
                    <span className='opacity-60 text-xs'>{item.description}</span>
                    <span className='font-bold'>${item.price}</span>
                </div>
                <div>
                  { 
                      isadded && addedIndexes.includes(index)?
                       (<div className='flex flex-row gap-2'>
                           <button className='w-10 h-10 border-1 rounded-full bg-blue-700' onClick={()=> decrement(index)}>-</button> 
                           <span className='font-bold'>{itemArr[index]} <sub>in cart</sub></span>
                           <button className='w-10 h-10 border-1 full bg-blue-700' onClick={()=> increment(index)}>+</button>
                       </div>) :
                     ( <button className='bg-yellow-300 w-40 h-10 rounded' onClick={() => addCart(index)}> Add to Cart</button>)
                  }
                </div>
            </div>
            ))
        }
          <button className='m-10 w-20 h-10 border-1 bg-blue-600 ' onClick={changeContent}>Next</button>
    </div>}
   </div>
  )
}

export default Home;