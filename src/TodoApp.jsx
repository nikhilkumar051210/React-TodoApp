
import { useState,useEffect } from "react";
import "./TodoApp.css";
import {TodoForm} from "./TodoForm";
import { TodoList } from "./TodoList";
import {TodoDate} from "./TodoDate";

const todoKey = "reactTodo";

export const TodoApp = () => {
    const [task, setTask] = useState(() => {
        try {
            const rawTodos = localStorage.getItem(todoKey);
            if (!rawTodos || rawTodos === "undefined") return [];
            return JSON.parse(rawTodos);
        } catch (error) {
            console.error("Corrupted JSON in localStorage, resetting:", error);
            return [];
        }
    });

    // 2. Wrap the localStorage write in a useEffect
    useEffect(() => {
        if (task !== undefined) {
            localStorage.setItem(todoKey, JSON.stringify(task));
        }
    }, [task]); // This ensures it ONLY saves when the 'task' array actually changes

    const handleFormSubmit = (inputValue) => {
        const {id, content, checked} = inputValue;

        // to check if the input field is empty or not
        if(!content) return;

        // to check if the data is already existing or not
        // if(task.includes(inputValue))   return;
        const ifTodoContentMatched = task.find(
          (curTask) => curTask.content === content
        );
        if(ifTodoContentMatched) return;

        // 
        setTask((prevTask) => [...prevTask, 
           {id,content,checked} // {id:id, content: content, checked: checked}
        ]);
    };

   
    //todo handleDeleteTodo function
    const handleDeleteTodo = (value) => {
        console.log(task);
        console.log(value);
        const updatedTask = task.filter((curTask) => curTask.content !== value);
        setTask(updatedTask);
    }

    // todo handleClearTodoData functionality
    const handleClearTodoData = () => {
        setTask([]);
    }

    // todo handleCheckedTodo Functionality
    const handleCheckedTodo = (content) => {
         const updatedTask = task.map((curTask) => {
          if(curTask.content === content){
             return{ ...curTask, checked: !curTask.checked};
          } else {
             return curTask;
          }
         });
         setTask(updatedTask);
    }

    return(
        <section className="todo-container">
             <header>
                <h1>Todo List</h1>
                <TodoDate/>
             </header>
             <TodoForm onAddTodo={handleFormSubmit}/>
             <section className="myUnOrdList">
                  <ul>
                    {
                        task.map((curTask) => {
                             return(
                                 <TodoList
                                  key={curTask.id} 
                                  data={curTask.content} 
                                  checked = {curTask.checked}
                                  onHandleDeleteTodo={handleDeleteTodo}
                                  onHandleCheckedTodo = {handleCheckedTodo}
                                  />
                             );
                        })
                    }
                  </ul>
             </section>
             <section className="clear-btn" onClick={handleClearTodoData}>Clear all</section>
        </section>
    )
}

