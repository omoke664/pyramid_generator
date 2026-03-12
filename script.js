
const character = '*'
const count = 8;

let rows = [];


let isInverted = false;


function padRow(rowNumber, rowCount){
    return ' '.repeat(rowCount - rowNumber) + character.repeat(2*rowNumber) + ' '.repeat(rowCount - rowNumber)
};


for (let i = 1; i < count; i++){
    if(isInverted){
        rows.unshift(padRow(i, count));
    }else{
        rows.push(padRow(i, count));
    }
    
};

result = '';

for(const row of rows){
    result += row;
}



console.log(rows);