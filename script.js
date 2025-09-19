let tareas = JSON.parse(localStorage.getItem("tareas")) || [];

function mostrarTareas() {
  const lista = document.getElementById("listaTareas");
  lista.innerHTML = "";

  tareas.forEach((tarea, index) => {
    const li = document.createElement("li");
    li.textContent = tarea.texto;

    if (tarea.completada) {
      li.classList.add("completada");
    }

    // Botón completar
    const btnCompletar = document.createElement("button");
    btnCompletar.textContent = "✔";
    btnCompletar.onclick = () => completarTarea(index);

    // Botón eliminar
    const btnEliminar = document.createElement("button");
    btnEliminar.textContent = "🗑";
    btnEliminar.onclick = () => eliminarTarea(index);

    li.appendChild(btnCompletar);
    li.appendChild(btnEliminar);
    lista.appendChild(li);
  });
}

function agregarTarea() {
  const input = document.getElementById("tareaInput");
  const texto = input.value.trim();

  if (texto !== "") {
    tareas.push({ texto, completada: false });
    localStorage.setItem("tareas", JSON.stringify(tareas));
    input.value = "";
    mostrarTareas();
  }
}

function completarTarea(index) {
  tareas[index].completada = !tareas[index].completada;
  localStorage.setItem("tareas", JSON.stringify(tareas));
  mostrarTareas();
}

function eliminarTarea(index) {
  tareas.splice(index, 1);
  localStorage.setItem("tareas", JSON.stringify(tareas));
  mostrarTareas();
}

// Inicializar
mostrarTareas();
