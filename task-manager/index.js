let task = "Помыть посуду";
let completedTaskCount = 0;

function showTask() {
  if (task === "") {
    console.log("Задача отсутствует");
  } else {
    console.log(task);
  }
}

function setTask(taskDescription) {
  if (task === "") {
    task = taskDescription;
  } else {
    console.log("Не могу добавить задачу, завершите или удалите предыдущую");
  }
}

function completeTask() {
  if ((task === "")) {
    console.log("Задачи нет");
  } else {
    task = "";
    completedTaskCount++;
  }
};

function deleteTask(){
    if (task=== ''){
        console.log('Задачи нет');
    } else{
        task = '';
    }
}
