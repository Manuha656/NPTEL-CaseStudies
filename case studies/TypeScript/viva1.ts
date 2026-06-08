type Success = {
    status:"success",
    data:string
};

type Error1 = {
    status:"error",
    message:string
}

type ApiResponse = Success | Error1

const A:Success={
    status:"success",
    data:"Hello"
}

const B:Error1={
    status:"error",
    message:"TypeError"
}

function handleResponse(D:ApiResponse):void{
    if(D.status=="error")
        console.log(D.message)
    else
        console.log(D.data)
}

handleResponse(A);
handleResponse(B);