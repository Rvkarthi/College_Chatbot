import {useState} from 'react'
import axios from 'axios'

const Chat = () => {
    
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  // input.addEventLister('keypress', function (e) {
  //   if (e.key === 'Enter') {          
  //     handlesubmit()    
  //   }})  

  
  function handlesubmit(){
    // Handle form submission logic here
    // setMessages([...messages, {role: "user", content: input}])
    setIsLoading(true)
    try {
      axios.post('http://localhost:11434/api/generate', {
        "model": "avcbot",
        "prompt": input,
        "temperature": 1,
        "stream": false
      })
      .then((response) => {
        setMessages([...messages, {role: "user", content: input}, {role: "assistant", content: response.data.response}])
        setIsLoading(false)
      })
      .catch((error) => {
        console.error('Error:', error);
      });

    } catch (error) {
      console.error('Error:', error);
    }
    setInput('')
  }
  
  return (
    <div className='w-[95vw] md:w-[80vw] my-20 mx-auto'>
            
            <div className='flex flex-row w-full justify-center '>
                
                    <div className="messages h-full w-[98%] md:w-[80%] ">
                        {messages.map((message, key) => (
                            <>
                            {message.role === "user" ? (
                               <div key={key} className='md:p-2 md:m-2 rounded-md w-auto flex justify-end mb-5'><h3 className='inline bg-slate-400/20 p-2 rounded-md ring font-semibold text-slate-50 text-1xl uppercase'>{message.content}</h3></div>
                            ) : (
                              <div key={key} className=' p-2 m-2 rounded-md w-auto flex justify-start mb-5'><h3 className='inline text-slate-200 text-start md:text-justify p-2 rounded-md'>{message.content}</h3></div>
                            )
                            } 
                            </>
                          ))}
                    </div>
        
            </div>

            
            <div className="input backdrop-blur-sm drop-shadow-2xl  rounded-lg fixed w-full md:w-[80%] bottom-10 mx-auto p-5 flex flex-row justify-between space-x-4 items-center">
                <input type="text" id='userInput' value={input} className='w-4/5 h-10 p-2 rounded-md bg-slate-400 placeholder:text-slate-900' placeholder='Type your message here...' onChange={(e) => setInput(e.target.value)} onKeyDown={(e)=>{if (e.key === 'Enter') {
              handlesubmit()
            }}}/>
                <button className='w-1/5 h-10 bg-blue-500/50  text-slate-100 rounded-md flex' onClick={handlesubmit}><div className='flex mx-2 items-center'>Send {isLoading? <span className='animate-spin ml-5'>.</span>: ""}</div></button>
           </div>   
    </div>
  )
}

export default Chat