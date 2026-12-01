function fetchSkills() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const ok = true; // try changing this to false
      if (ok) {
        resolve([{ name: "React", done: false }]);
      } else {
        reject(new Error("Could not load skills"));
      }
    }, 1000); // waits 1 second to simulate a network request
  });
}

fetchSkills()
  .then((skills) => console.log("Loaded:", skills))
  .catch((err) => console.log("Error:", err.message));

console.log("This prints first, before the data arrives.");



//excercise 1 and 2

async function fetchHours(){
    return new Promise((resolve, reject) =>{
        const condition = true; //to be changed to see what can happen if promise returns rejection
setTimeout(()=>{
    if(condition){
    resolve(42);
    }
    else{
        reject(new Error("Error in solving calculating the total hours"));
    }
},500)
    });
}
async function myResult(){
    try{
    const result = await fetchHours();
    console.log(`Total Hours ${result}`);
    }
    catch(e){
        console.log(`Error: ${e.message}`);
    }
}

myResult();

//exercise 3


async function showSkills() {
  try {
    const skills = await fetchSkills();
    console.log("Loaded with await:", skills);
  } catch (err) {
    console.log("Error with await:", err.message);
  }
}

showSkills();


async function loadDashboard(){
    const [skills, hours] = await Promise.all([fetchSkills(), fetchHours()]);
    console.log(`Await skills with all: ${skills}`);
    console.log(`Await hours with all: ${hours}`);
}

loadDashboard();