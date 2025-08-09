 const name = prompt("Введите ваше имя:");

  if (name) {
    const isAdult = confirm("Вам есть 18?");
    
    if (isAdult) {
      alert("Вы приняты, " + name + "!");
    } else {
      alert("Вы нам не подходите.");
    }
  } else {
    alert("Имя не введено.");
  }