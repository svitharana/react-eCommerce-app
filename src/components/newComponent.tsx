import { useCounterStore } from "../store";

interface Prop {
  count: number;
}
function NewComponent({ count }: Prop) {
  const increment = useCounterStore((state) => state.increament);
  const decrement = useCounterStore((state) => state.decreament);
  return (
    <div>
      count {count}
      <button onClick={increment}>Increment</button>
      <button onClick={decrement}>Decrement</button>
    </div>
  );
}

export default NewComponent;
