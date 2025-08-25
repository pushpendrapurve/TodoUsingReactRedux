import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { removeTodo } from '../features/todo/TodoSlice'

const Todos = () => {
    const todos = useSelector(state => state.todos)
    const dispatch = useDispatch()

  return (
    <>
    {todos && <h1>Todos....</h1> }
    {todos.map((T)=>(
        <li key={T.id} className='w-full bg-gray-400 list-none mt-2 rounded border border-black text-xl flex justify-between pl-1'>
            {T.text}
            <button onClick={()=> dispatch(removeTodo(T.id))} className='bg-indigo-500 text-red-600 font-bold text-2xl pl-3 pr-3  m-1 rounded '>X</button>
        </li>
    ))
     
    }
    </>
  )
}

export default Todos
