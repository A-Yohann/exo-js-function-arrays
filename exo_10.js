const arr = ['1','2','3','4','2','4','4','1','1']

function removesDuplicates(arr){
    return [...new Set(arr)]
}

console.log(removesDuplicates(arr))