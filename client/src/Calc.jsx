import React, { useState } from 'react';

function Calc() {
  const [billAmount, setBillAmount] = useState('');
  const [tipPercentage, setTipPercentage] = useState(0);
  const [totalPersons, settotalPersons] = useState('');
  const [tipAmount, setTipAmount] = useState(0);



  const calculateTip = () => {
    const amount = parseFloat(billAmount);
    if (isNaN(amount) || amount <= 0) {
      setTipAmount(0); 
      
  
      return;
    }
    const calculatedTip = (amount * tipPercentage) / 100;
   
    setTipAmount(calculatedTip);
  };

  const Total = () =>{
    if (isNaN(amount)  || amount <=0){
        settotalPersons(0);

        return;
    }
   

    settotalPersons(Total);
  };

 


  return (
   
    <div style={{ backgroundColor: 'lightblue',  padding: '10px', margin:'100px', marginLeft:"600px" , marginBottom:'500px', borderRadius:'10px', width:'300px', justifyContent:'center' }} className='center-container'>
      <div style={{justifyContent:'center' , alignItems:'center'}} className="centered-div">
        <label htmlFor="billAmount" style={{borderRadius:'10px', margin:'8px' }}>Bill :</label>
        <input
          type="number"
          id="billAmount"
          value={billAmount}
          onChange={(e) => setBillAmount(e.target.value)}
        />
      </div>
      <div>
        <p>Select Tip:</p>
        <button onClick={() => setTipPercentage(10)} className='m-2 bg-primary text-white ' style={{borderRadius:'7px' , }}>10%</button>
        <button onClick={() => setTipPercentage(15)} className='m-2 bg-primary text-white' style={{borderRadius:'7px'}}>15%</button>
        <button onClick={() => setTipPercentage(20)} className='m-2 bg-primary text-white' style={{borderRadius:'7px'}}>20%</button>
                <button onClick={() => setTipPercentage(50)} className='m-2 bg-primary text-white' style={{borderRadius:'7px'}}>50%</button>
                        <button onClick={() => setTipPercentage(50)} className='m-2 bg-primary text-white' style={{borderRadius:'7px'}}>50%</button>
                        <input  type="number" placeholder='Custom' className='m-2 bg-white text-black w-5'/>
      </div>

       <div>
        <label htmlFor="totalPersons" style={{borderRadius:'10px', margin:'8px'}}>Total:</label>
        <input
          type="number"
          id="persons"
          value={totalPersons}
          onChange={(e) => settotalPersons(e.target.value)}
        />
      </div>
      <button onClick={calculateTip} className='m-2 align-items-center justify-content-centre' style={{borderRadius:'10px'}}>Calculate Tip</button>
      {tipAmount > 0 && <p>Tip Amount: ${tipAmount.toFixed(2)}</p>}

       <button onClick={Total} className='m-2 align-items-center justify-content-centre' style={{borderRadius:'10px'}}>Per person</button>
      {tipAmount > 0 && <p>Tip Amount: ${tipAmount.toFixed(2)}</p>}
      {totalPersons > 0 && <p>Total: ${totalPersons}</p>}

     
    </div>
   
  );
}

export default Calc;