function addTodo() {
  var input = document.getElementById("todoInput");
  var text = input.value;

  if (text == "") {
    alert("Please enter a task");
    return;
  }
  var li = document.createElement("li");
  li.className = "flex justify-between items-center mb-2";

  var span = document.createElement("span");
  span.innerText = text;

  var btn = document.createElement("button");
  btn.innerText = "Delete";
  btn.className = "bg-red-500 text-white px-2 rounded";

  btn.onclick = function () {
    li.remove();
  };

  li.appendChild(span);
  li.appendChild(btn);
  document.getElementById("todoList").appendChild(li);

  input.value = "";
}
