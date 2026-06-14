/* Position Size & Risk Calculator
   - Editable data and assumptions live in data/articles.js and data/brokers.js
   - Assumptions: for Forex pip math the account currency is treated as the quote currency.
*/

function qs(sel){return document.querySelector(sel)}

function fmt(n){if(n===null||n===undefined||isNaN(n)) return '-';return Number(n).toLocaleString(undefined,{maximumFractionDigits:6})}

function calculate(){
  const account = parseFloat(qs('#account').value)
  const currency = qs('#account-currency').value
  const riskPct = parseFloat(qs('#risk-pct').value)
  const entry = parseFloat(qs('#entry').value)
  const stop = parseFloat(qs('#stop').value)
  const instrument = qs('#instrument').value
  const tp = parseFloat(qs('#tp').value)

  const errEl = qs('#calc-error')
  errEl.textContent = ''

  if(!account || account<=0){errEl.textContent='Enter a valid account balance.';return}
  if(!riskPct || riskPct<=0){errEl.textContent='Enter a valid risk %.';return}
  if(!entry || !stop){errEl.textContent='Enter both entry and stop-loss prices.';return}
  if(entry === stop){errEl.textContent='Stop-loss cannot equal entry.';return}

  const riskAmount = account * (riskPct/100)

  if(instrument==='forex'){
    // pip size assumption: JPY pairs use 0.01, others 0.0001
    const pipSize = (qs('#pair') && qs('#pair').value && qs('#pair').value.toUpperCase().includes('JPY'))?0.01:0.0001
    const stopPips = Math.abs(entry - stop) / pipSize
    // pip value per unit (quote currency) approximated as pipSize
    const pipValuePerUnit = pipSize
    const units = riskAmount / (stopPips * pipValuePerUnit)
    const lots = units / 100000

    qs('#out-position').textContent = fmt(units) + ' units (' + (lots>0.00001?lots.toFixed(4):'<0.0001') + ' lots)'
    qs('#out-risk-amt').textContent = currency + ' ' + fmt(riskAmount)
    qs('#out-distance').textContent = Math.round(stopPips*100)/100 + ' pips'
    if(tp && tp!==entry){
      const rewardPips = Math.abs(tp - entry)/pipSize
      const rr = (rewardPips/stopPips).toFixed(2)
      qs('#out-rr').textContent = rr + ' : 1'
    } else qs('#out-rr').textContent = '-'
  } else {
    // Crypto and CFD: distance in price units
    const distance = Math.abs(entry - stop)
    if(distance===0){errEl.textContent='Stop-loss distance is zero.';return}
    const units = riskAmount / distance
    const distancePct = (distance / entry) * 100

    qs('#out-position').textContent = fmt(units) + ' units'
    qs('#out-risk-amt').textContent = currency + ' ' + fmt(riskAmount)
    qs('#out-distance').textContent = distance.toFixed(6) + ' (' + distancePct.toFixed(2) + '%)'
    if(tp && tp!==entry){
      const rr = (Math.abs(tp-entry)/distance).toFixed(2)
      qs('#out-rr').textContent = rr + ' : 1'
    } else qs('#out-rr').textContent = '-'
  }
}

function initCalculator(){
  const inputs = Array.from(document.querySelectorAll('.calc-input'))
  inputs.forEach(i=>i.addEventListener('input',calculate))
  qs('#calc-run').addEventListener('click',calculate)
  calculate()
}

function initTheme(){
  const root = document.documentElement
  const stored = localStorage.getItem('theme') || 'dark'
  if(stored==='light') root.setAttribute('data-theme','light')
  qs('#theme-toggle').addEventListener('click',()=>{
    const cur = root.getAttribute('data-theme')
    const next = cur==='light' ? 'dark' : 'light'
    root.setAttribute('data-theme', next)
    localStorage.setItem('theme', next)
  })
}

document.addEventListener('DOMContentLoaded',()=>{initTheme(); if(document.querySelector('#calculator')) initCalculator()})
