import React from 'react'

const Flex = () => {
  return (
    <>
      <div className="flex flex-row flex-wrap border-4 p-5 m-5">
        <div className=" border-4 p-5 m-5">01</div>
        <div className=" border-4 p-5 m-5">02</div>
        <div className=" border-4 p-5 m-5">03</div>
        <div className=" border-4 p-5 m-5">04</div>
        <div className=" border-4 p-5 m-5">05</div>
        <div className=" border-4 p-5 m-5">06</div>
      </div>

      <p>withou flex-wrap</p>
      <div className="flex flex-row border-4 p-5 m-5">
        <div className="basis-1/5 border-4 p-5 m-5">basis-1/5</div>
        <div className="basis-2/5 border-4 p-5 m-5">basis-2/5</div>
        <div className="basis-2/5 border-4 p-5 m-5">basis-2/5</div>
      </div>
      
      <p>flex-wrap</p>
      <div className="flex flex-row flex-wrap border-4 p-5 m-5">
        <div className="basis-1/6 border-4 p-5 m-5">basis-1/6</div>
        <div className="basis-2/6 border-4 p-5 m-5">basis-2/6</div>
        <div className="basis-2/6 border-4 p-5 m-5">basis-2/6</div>
      </div>
    </>

      
  )
}

export default Flex