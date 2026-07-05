import React, { useState, useMemo, useEffect, useRef, useCallback } from 'react';

function App() {
  
  const [text, setText] = useState('');
  const [amount, setAmount] = useState('');
  const [transactions, setTransactions] = useState([]); 
  const textInputRef = useRef(null);

  
  useEffect(() => {
    
    const mockFetchData = [
      { id: 1, text: 'Salary', amount: 5000 },
      { id: 2, text: 'Books', amount: -500 },
      { id: 3, text: 'Gym Membership', amount: -1200 }
    ];

    
    const timer = setTimeout(() => {
      setTransactions(mockFetchData);
    }, 1000);

    return () => clearTimeout(timer);
  }, []); 

  const deleteTransaction = useCallback((id) => {
    setTransactions((prevTransactions) => 
      prevTransactions.filter(transaction => transaction.id !== id)
    );
  }, []);
  const { total, income, expense } = useMemo(() => {
    const amounts = transactions.map(transaction => transaction.amount);
    const total = amounts.reduce((acc, item) => (acc += item), 0).toFixed(2);
    const income = amounts.filter(item => item > 0).reduce((acc, item) => (acc += item), 0).toFixed(2);
    const expense = (amounts.filter(item => item < 0).reduce((acc, item) => (acc += item), 0) * -1).toFixed(2);

    return { total, income, expense };
  }, [transactions]);

  const handleFormSubmit = (e) => {
    e.preventDefault();

    if (text.trim() === '' || amount === '') {
      alert('Please add a description and amount');
      return;
    }

    const newTransaction = {
      id: Math.floor(Math.random() * 10000000),
      text: text,
      amount: +amount
    };

    setTransactions([...transactions, newTransaction]);
    setText('');
    setAmount('');

    textInputRef.current.focus();
  };

  return (
    <div style={{ maxWidth: '450px', margin: '50px auto', padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h2>Expense Tracker</h2>
      
      {/* Balance Summary Box */}
      <div style={{ display: 'flex', justifyContent: 'space-between', background: '#f4f4f4', padding: '15px', borderRadius: '8px', marginBottom: '20px' }}>
        <div>
          <h4>Your Balance</h4>
          <h1>${total}</h1>
        </div>
        <div>
          <h4 style={{ color: 'green', margin: '5px 0' }}>Income: +${income}</h4>
          <h4 style={{ color: 'red', margin: '5px 0' }}>Expense: -${expense}</h4>
        </div>
      </div>

      {/* Add New Transaction Form */}
      <h3>Add New Transaction</h3>
      <form onSubmit={handleFormSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '20px' }}>
        <input 
          type="text" 
          value={text}
          ref={textInputRef} 
          onChange={(e) => setText(e.target.value)}
          placeholder="Enter expense name (e.g., Food, Salary)..." 
          style={{ padding: '10px', borderRadius: '4px', border: '1px solid #ccc' }} 
        />
        <input 
          type="number" 
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="Amount (+ for income, - for expense)..." 
          style={{ padding: '10px', borderRadius: '4px', border: '1px solid #ccc' }} 
        />
        <button type="submit" style={{ padding: '10px', background: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>
          Add Transaction
        </button>
      </form>

      {/* History List */}
      <h3>History</h3>
      {transactions.length === 0 ? <p>Loading data...</p> : null}
      <ul style={{ listStyleType: 'none', padding: 0 }}>
        {transactions.map((transaction) => {
          const isIncome = transaction.amount > 0;
          const bgColor = isIncome ? '#e1f5fe' : '#ffebee';
          const textColor = isIncome ? 'green' : 'red';
          const sign = isIncome ? '+' : '';

          return (
            <li key={transaction.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px', background: bgColor, marginBottom: '5px', borderRadius: '4px', alignItems: 'center' }}>
              <span>{transaction.text}</span>
              <div>
                <span style={{ color: textColor, fontWeight: 'bold', marginRight: '15px' }}>
                  {sign}${transaction.amount}
                </span>
                {/* Delete Button */}
                <button 
                  onClick={() => deleteTransaction(transaction.id)} 
                  style={{ background: 'transparent', border: 'none', color: '#aaa', cursor: 'pointer', fontWeight: 'bold' }}
                >
                  X
                </button>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default App;