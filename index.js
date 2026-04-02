const groups = document.querySelectorAll("#animals > .group");
console.log(groups.length);
const list = [...groups].map((group) => {
  console.log(group);
  const animals = group.querySelectorAll(".ul > li");
  console.log(animals);
});
