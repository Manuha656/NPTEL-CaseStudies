let res: any = {};
function recordAnswer(questionID:any, answer:any): void{
    res[questionID] = answer
}
recordAnswer("q1", "TypeScript");   
recordAnswer(2, 90);                        
recordAnswer(true, ["HTML", "CSS"]); 

console.log("Recorded Answers:", res);