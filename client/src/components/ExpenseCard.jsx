
function ExpenseCard(props) {
  return (
    <div>
      <h3>{props.title}</h3>
      <p>Amount: ₹{props.amount}</p>
    </div>
  );
}

export default ExpenseCard;
