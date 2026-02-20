import { useState, useEffect } from 'react'
import './Home.css'

function Home({ user, onLogout }) {
  const [balance, setBalance] = useState(user?.balance || 0)
  const [transactions, setTransactions] = useState(user?.transactions || [])
  const [showCreditModal, setShowCreditModal] = useState(false)
  const [showDebitModal, setShowDebitModal] = useState(false)
  const [creditAmount, setCreditAmount] = useState('')
  const [debitAmount, setDebitAmount] = useState('')
  const [creditDescription, setCreditDescription] = useState('')
  const [debitDescription, setDebitDescription] = useState('')

  useEffect(() => {
    // Update balance and transactions from localStorage
    if (!user || !user.id) return
    
    const users = JSON.parse(localStorage.getItem('users') || '[]')
    const currentUser = users.find(u => u.id === user.id)
    if (currentUser) {
      setBalance(currentUser.balance)
      setTransactions(currentUser.transactions || [])
    }
  }, [user?.id])

  const updateUserInStorage = (newBalance, newTransaction) => {
    if (!user || !user.id) return
    
    const users = JSON.parse(localStorage.getItem('users') || '[]')
    const userIndex = users.findIndex(u => u.id === user.id)
    
    if (userIndex !== -1) {
      const updatedTransactions = newTransaction 
        ? [...(users[userIndex].transactions || []), newTransaction]
        : users[userIndex].transactions || []
      
      users[userIndex].balance = newBalance
      users[userIndex].transactions = updatedTransactions
      localStorage.setItem('users', JSON.stringify(users))
      
      setBalance(newBalance)
      setTransactions(updatedTransactions)
    }
  }

  const handleCredit = (e) => {
    e.preventDefault()
    const amount = parseFloat(creditAmount)
    
    if (amount <= 0) {
      alert('Amount must be greater than 0')
      return
    }

    const newBalance = balance + amount
    const transaction = {
      id: Date.now().toString(),
      type: 'Credit',
      amount: amount,
      description: creditDescription || 'Deposit',
      date: new Date().toISOString(),
      balance: newBalance
    }

    updateUserInStorage(newBalance, transaction)
    setShowCreditModal(false)
    setCreditAmount('')
    setCreditDescription('')
    alert(`Successfully credited ₹${amount.toFixed(2)}`)
  }

  const handleDebit = (e) => {
    e.preventDefault()
    const amount = parseFloat(debitAmount)
    
    if (amount <= 0) {
      alert('Amount must be greater than 0')
      return
    }

    if (amount > balance) {
      alert('Insufficient balance')
      return
    }

    const newBalance = balance - amount
    const transaction = {
      id: Date.now().toString(),
      type: 'Debit',
      amount: amount,
      description: debitDescription || 'Withdrawal',
      date: new Date().toISOString(),
      balance: newBalance
    }

    updateUserInStorage(newBalance, transaction)
    setShowDebitModal(false)
    setDebitAmount('')
    setDebitDescription('')
    alert(`Successfully debited ₹${amount.toFixed(2)}`)
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  return (
    <div className="home-container">
      <header className="home-header">
        <div className="header-content">
          <div>
            <h1>SecureVault Banking</h1>
            <p>Welcome, {user?.fullName}</p>
          </div>
          <button onClick={onLogout} className="logout-btn">Logout</button>
        </div>
      </header>

      <main className="home-main">
        {/* Balance Card */}
        <div className="balance-card">
          <div className="balance-content">
            <div>
              <p className="balance-label">Account Balance</p>
              <h2 className="balance-amount">₹{balance.toFixed(2)}</h2>
            </div>
            <div className="balance-icon">💰</div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="quick-actions">
          <h3>Quick Actions</h3>
          <div className="action-buttons">
            <button 
              className="action-btn credit-btn"
              onClick={() => setShowCreditModal(true)}
            >
              <span className="btn-icon">➕</span>
              <span>Credit</span>
            </button>
            <button 
              className="action-btn debit-btn"
              onClick={() => setShowDebitModal(true)}
            >
              <span className="btn-icon">➖</span>
              <span>Debit</span>
            </button>
          </div>
        </div>

        {/* Transactions */}
        <div className="transactions-section">
          <h3>Recent Transactions</h3>
          <div className="transactions-list">
            {transactions.length === 0 ? (
              <div className="no-transactions">
                <p>No transactions yet</p>
                <p className="subtext">Your transaction history will appear here</p>
              </div>
            ) : (
              transactions.slice().reverse().map(transaction => (
                <div 
                  key={transaction.id} 
                  className={`transaction-item ${transaction.type.toLowerCase()}`}
                >
                  <div className="transaction-info">
                    <div className="transaction-type">
                      <span className="type-icon">
                        {transaction.type === 'Credit' ? '⬇️' : '⬆️'}
                      </span>
                      <span className="type-text">{transaction.type}</span>
                    </div>
                    <p className="transaction-description">{transaction.description}</p>
                    <p className="transaction-date">{formatDate(transaction.date)}</p>
                  </div>
                  <div className="transaction-amount">
                    <span className={`amount ${transaction.type.toLowerCase()}`}>
                      {transaction.type === 'Credit' ? '+' : '-'}₹{transaction.amount.toFixed(2)}
                    </span>
                    <p className="balance-after">Balance: ₹{transaction.balance.toFixed(2)}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Other Services */}
        <div className="services-section">
          <h3>Other Services</h3>
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">💳</div>
              <h4>Card Management</h4>
              <p>Manage your debit and credit cards</p>
            </div>
            <div className="service-card">
              <div className="service-icon">📊</div>
              <h4>Account Statement</h4>
              <p>Download your account statements</p>
            </div>
            <div className="service-card">
              <div className="service-icon">🔐</div>
              <h4>Security Settings</h4>
              <p>Update your security preferences</p>
            </div>
            <div className="service-card">
              <div className="service-icon">💸</div>
              <h4>Money Transfer</h4>
              <p>Transfer money to other accounts</p>
            </div>
            <div className="service-card">
              <div className="service-icon">📱</div>
              <h4>Mobile Banking</h4>
              <p>Enable mobile banking features</p>
            </div>
            <div className="service-card">
              <div className="service-icon">🏦</div>
              <h4>Branch Locator</h4>
              <p>Find nearest branch locations</p>
            </div>
          </div>
        </div>
      </main>

      {/* Credit Modal */}
      {showCreditModal && (
        <div className="modal-overlay" onClick={() => setShowCreditModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3>Credit Money</h3>
            <form onSubmit={handleCredit}>
              <div className="form-group">
                <label>Amount (₹)</label>
                <input
                  type="number"
                  step="0.01"
                  value={creditAmount}
                  onChange={(e) => setCreditAmount(e.target.value)}
                  placeholder="Enter amount"
                  required
                />
              </div>
              <div className="form-group">
                <label>Description (Optional)</label>
                <input
                  type="text"
                  value={creditDescription}
                  onChange={(e) => setCreditDescription(e.target.value)}
                  placeholder="e.g., Salary, Deposit"
                />
              </div>
              <div className="modal-buttons">
                <button type="button" onClick={() => setShowCreditModal(false)} className="cancel-btn">
                  Cancel
                </button>
                <button type="submit" className="confirm-btn">Credit</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Debit Modal */}
      {showDebitModal && (
        <div className="modal-overlay" onClick={() => setShowDebitModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3>Debit Money</h3>
            <form onSubmit={handleDebit}>
              <div className="form-group">
                <label>Amount (₹)</label>
                <input
                  type="number"
                  step="0.01"
                  value={debitAmount}
                  onChange={(e) => setDebitAmount(e.target.value)}
                  placeholder="Enter amount"
                  required
                />
              </div>
              <div className="form-group">
                <label>Description (Optional)</label>
                <input
                  type="text"
                  value={debitDescription}
                  onChange={(e) => setDebitDescription(e.target.value)}
                  placeholder="e.g., Shopping, Bill Payment"
                />
              </div>
              <div className="modal-buttons">
                <button type="button" onClick={() => setShowDebitModal(false)} className="cancel-btn">
                  Cancel
                </button>
                <button type="submit" className="confirm-btn">Debit</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default Home
