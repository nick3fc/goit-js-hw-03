function slugify(title) {
  let titleArr = title.toLowerCase().split('');

  for (let i = 0; i < titleArr.length; i++) {
    if (titleArr[i] === ' ') {
      titleArr[i] = '-';
    }
  }
  let newTitle = titleArr.join('');
  return newTitle;
}

console.log(slugify('Arrays for beginners')); // "arrays-for-beginners"
console.log(slugify('English for developer')); // "english-for-developer"
console.log(slugify('Ten secrets of JavaScript')); // "ten-secrets-of-javascript"
console.log(slugify('How to become a JUNIOR developer in TWO WEEKS')); // "how-to-become-a-junior-developer-in-two-weeks"

console.log('');
