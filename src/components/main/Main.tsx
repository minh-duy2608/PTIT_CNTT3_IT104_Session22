import "./Main.scss"

export default function Main() {
  return (
    <div>
      <div>
        Code a todo list
        <input type="checkbox" />
      </div>
      <div>
        Learn React Typescript
        <input type="checkbox" />
      </div>
      <div>
        Move done items at the end?
        <label className="switch">
          <input type="checkbox" />
          <span className="slider"></span>
        </label>
      </div>
    </div>
  );
}
