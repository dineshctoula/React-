import {useState} from 'react';
import './App.css';
import styles from './Badge.module.css';


const plans=[
  {id:'free', name:'Free', price:0, features:['Feature 1','Feature 2']},
  {id:'basic', name:'Basic', price:10, features:['Feature 1','Feature 2','Feature 3']},
{id:'premium', name:'Premium', price:20, features:['Feature 1','Feature 2','Feature 3','Feature 4']},   


]
function Plan({plan, active, onPick}) {
  return (
    <div className={`plan ${active ? 'active' : ''}`} onClick={()=>onPick(plan.id)}>
      <h2>{plan.name}</h2>
      {plan.id==='premium' && <span className={styles.badge}>Best Value</span>}
      <p>${plan.price}/month</p>
      <ul>
        {plan.features.map((feature, index) => (
          <li key={index}>{feature}</li>
        ))}
      </ul>
    </div>
  );
}

function App() {
  const [selectedPlan, setSelectedPlan] = useState('free');

  const handlePick = (planId) => {
    setSelectedPlan(planId);
  };

  return (
    <div className="App">
      <h1>Choose Your Plan</h1>
      <div className="plans">
        {plans.map((plan) => (
          <Plan
            key={plan.id}
            plan={plan}
            active={selectedPlan === plan.id}
            onPick={handlePick}
          />
        ))}
      </div>
    </div>
  );
}

export default App;