const arr1 = ['voiture', 'velo','moto'];
const arr2 = ['train', 'bateau','avion'];
const merged = [];
function mergeArray (arr1,arr2) {
    merged.push(...arr2)
    merged.push(...arr1)
    return merged
}

console.log(mergeArray(arr1,arr2))



