function App() {
  

  return (

  <main className= "min-h-screen bg-purple-200 p-4 md:p-8 ">
    <div className="max-w-6xl mx-auto space-y-6"> 

    <header className = "flex items-center justify-between">
      <div className="flex-col"> 
    <h1 className= "text-3xl text-purple-800">TournyMaker</h1>
    <h2 className= "text-2xl">Tournament Portal</h2>
    </div>
    <div>
          <button type= "button" className="text-1xl bg-white text-black px-4 py-2 rounded-md hover:bg-yellow-50">Back to Admin </button>
    </div>
    </header>

    <div id="tournament details" className = " grid grid-cols-1 md:grid-cols-3 gap-4 mt-3 " >

    <div className="bg-white px-5 py-5 rounded-2xl text-2l" >Tournament Type
      <p className="justify-left">1v1</p>
    </div>
    <div className="bg-white px-5 py-5  rounded-2xl text-2l" >Matches Completed
    <p className="justify-center">0 / 2</p>
    </div>
    <div className="bg-white px-5 py-5  rounded-2xl text-2l" >Matches Remaining
      <p className="justify-center">2</p>
    </div>
    
    </div>

    <div id="tournament bracket" className="bg-white py-45 rounded-2xl mt-5 relative">
    <p className="text-left text-2l absolute top-3 left-3">Tournament Bracket</p>

    <div id="Rounds" className="grid grid-cols-1 md:grid-cols-3 absolute text-center ml-5 top-15"> 
    <div className="bg-white px-3 py-2 border rounded-xl text-xs">Round 1</div>
    <div className="bg-white px-3 py-2 border rounded-xl text-xs">Quarter Finals</div>
    </div>
    </div>


    <div id="results" className="bg-white py-45 rounded-2xl mt-5 relative">
    <p className="text-left text-2l absolute top-3 left-3">Match Results</p>

    <div id="brackets" className="flex flex-col  ml-5 mr-5 w-278  absolute top-15 "> 
    <div className="bg-gray-200 px-3 py-2 border rounded-xl text-xs absolute h-25 w-278 "></div>
    <p className=" text-xs m-3 py-1 px-1 absolute border rounded-xl"> Match 1</p>
    <p className="bg-gray-300 text-xs m-3 py-1 px-1 absolute border rounded-3xl right-1"> Pending</p>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 ml-3 mr-3 mt-12 absolute justify-items-center items-center ">

        <div className="bg-gray-100  p-2 rounded-xl h-10 w-85" >
          <p className="text-left text-black text-l">Player A</p>
        </div>
        <div className=" p-2 px-5 py-5 text-2l h-10 w-90">
          <p className="text-center text-gray-400 -translate-y-3">VS</p>
        </div>
        <div className="bg-gray-100 p-2 rounded-xl h-10 w-85 " >
          <p className="text-left text-black text-l">Player B</p>
        </div>
    </div>

    
    <div className=" bg-gray-200 mt-30 px-3 py-2 border rounded-xl text-xs h-25 w-278 ">
      <p className=" text-xs mt-1 py-1 px-1 absolute border rounded-xl">Match 2</p>
      <p className="bg-gray-300 text-xs mr-3 mt-1 py-1 px-1 absolute border rounded-3xl right-1"> Pending</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 ml-3 mr-3 mt-43 absolute justify-items-center items-center ">

        <div className="bg-gray-100  p-2 rounded-xl h-10 w-85" >
          <p className="text-left text-black text-l">Player C</p>
        </div>
        <div className=" p-2 px-5 py-5 text-2l h-10 w-90">
          <p className="text-center text-gray-400 -translate-y-3">VS</p>
        </div>
        <div className="bg-gray-100 p-2 rounded-xl h-10 w-85 " >
          <p className="text-left text-black text-l">Player D</p>
        </div>
    </div>
    </div>
    </div>

    <div id="Upcoming Matches" className="bg-white py-45 rounded-2xl mt-5 relative">
      <p className="text-left text-2l absolute top-3 left-3">Upcoming Matches</p>
    <div id="brackets" className="grid grid-cols-1 md:grid-cols-3 absolute text-center top-0"> 
      <div id="brackets" className="flex flex-col  ml-5 mr-5 w-278  absolute top-15 "> 
    <div className="bg-gray-200 px-3 py-2 border rounded-xl text-xs absolute h-25 w-278 "></div>
    <p className=" text-xs m-3 py-1 px-1 absolute border rounded-xl"> Match 1</p>
    <p className="bg-gray-300 text-xs m-3 py-1 px-1 absolute border rounded-3xl right-1"> Pending</p>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 ml-3 mr-3 mt-12 absolute justify-items-center items-center ">

        <div className="bg-purple-300  p-2 rounded-xl h-10 w-85" >
          <p className="text-center text-black text-l">Player A</p>
        </div>
        <div className=" p-2 px-5 py-5 text-2l h-10 w-90">
          <p className="text-center text-gray-400 -translate-y-3">VS</p>
        </div>
        <div className="bg-blue-300 p-2 rounded-xl h-10 w-85 " >
          <p className="text-center text-black text-l">Player B</p>
        </div>
    </div>

    
    <div className=" bg-gray-200 mt-30 px-3 py-2 border rounded-xl text-xs h-25 w-278 ">
      <p className=" text-xs mt-1 py-1 px-1 absolute border rounded-xl">Match 2</p>
      <p className="bg-gray-300 text-xs mr-3 mt-1 py-1 px-1 absolute border rounded-3xl right-1"> Pending</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 ml-3 mr-3 mt-43 absolute justify-items-center items-center ">

        <div className="bg-purple-300  p-2 rounded-xl h-10 w-85" >
          <p className="text-center text-black text-l">Player C</p>
        </div>
        <div className=" p-2 px-5 py-5 text-2l h-10 w-90">
          <p className="text-center text-gray-400 -translate-y-3">VS</p>
        </div>
        <div className="bg-blue-300 p-2 rounded-xl h-10 w-85 " >
          <p className="text-center text-black text-l">Player D</p>
        </div>
    </div>
    </div>


    
    </div>
    </div>

    </div>
    </main>
    
  )
}




export default App
