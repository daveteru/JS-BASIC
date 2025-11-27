const str = 'my-short-string';
const arr = str.split('-');

const combinedarr = arr.map((word,indx)=> {
    if (indx === 0 ){
        return word;
    }
    else {
        const firstletter = word[0].toUpperCase();
        const allletter = word.slice(1);
        return firstletter + allletter;
    }
})

const finalarr=combinedarr.join("");


console.log(arr);
console.log(combinedarr);
console.log(finalarr);