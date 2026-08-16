interface User {
  name: string;
  age: number;
}

function canDrive(usr: User) {
  console.log('User is', usr.name)

  if (usr.age >= 16) {
    console.log("allow to drive");
  } else {
    console.log(" do not allow to drive");
  }
}

const tom = {
  name: "tom",
  age: 20
}

canDrive (tom)